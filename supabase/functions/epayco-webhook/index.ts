import { createClient } from 'npm:@supabase/supabase-js@2';
import { processAffiliateCommission } from '../_shared/affiliate.ts';
import { paymentCoversPlan, readWebhookBody, verifyEpaycoPayment } from '../_shared/epayco-verify.ts';
import { isPaidPlan, PLAN_PRICES } from '../_shared/plans.ts';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

// Public endpoint called by ePayco. The notification is never trusted on its own:
// every payment is confirmed against ePayco before anything is written.
Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: corsHeaders });

  try {
    const body = await readWebhookBody(req);
    const payment = await verifyEpaycoPayment(body);
    if (!payment) {
      console.warn('ePayco webhook rejected: payment could not be confirmed');
      return json({ error: 'Payment could not be verified' }, 400);
    }

    const userId = payment.extra1;
    const plan = payment.extra2;
    if (!UUID_RE.test(userId) || !isPaidPlan(plan)) {
      console.warn('ePayco webhook rejected: invalid user or plan', payment.ref);
      return json({ error: 'Invalid payment data' }, 400);
    }

    const supabase = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);

    // A payment that was already applied is never applied twice.
    const { data: existing } = await supabase
      .from('payment_transactions')
      .select('status')
      .eq('epayco_ref', payment.ref)
      .maybeSingle();
    if (existing?.status === 'approved') return json({ success: true, status: 'approved', duplicate: true });

    let status = 'pending';
    if (payment.code === '1') status = paymentCoversPlan(payment, plan) ? 'approved' : 'rejected';
    else if (payment.code === '2' || payment.code === '4') status = 'rejected';

    if (payment.code === '1' && status !== 'approved') {
      console.warn('ePayco payment does not cover the plan price', payment.ref, plan);
    }

    const { error: transactionError } = await supabase.from('payment_transactions').upsert(
      {
        user_id: userId,
        epayco_ref: payment.ref,
        plan,
        amount: payment.amount,
        currency: payment.currency || 'USD',
        status,
        response_data: {
          transaction_id: payment.transactionId,
          code: payment.code,
          reason: payment.reason,
          test: payment.isTest,
        },
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'epayco_ref' },
    );
    if (transactionError) {
      console.error('Error saving transaction:', transactionError.message);
      return json({ error: 'Could not record payment' }, 500);
    }

    if (status === 'approved') {
      const now = new Date();
      const expiresAt = new Date(now);
      expiresAt.setMonth(expiresAt.getMonth() + 1);

      const { error: subscriptionError } = await supabase.from('user_subscriptions').upsert(
        {
          user_id: userId,
          plan,
          is_active: true,
          is_trial: false,
          started_at: now.toISOString(),
          expires_at: expiresAt.toISOString(),
          updated_at: now.toISOString(),
        },
        { onConflict: 'user_id' },
      );
      if (subscriptionError) console.error('Error updating subscription:', subscriptionError.message);

      await processAffiliateCommission(supabase, userId, plan, PLAN_PRICES[plan]);
    }

    return json({ success: true, status });
  } catch (error) {
    console.error('Error processing webhook:', (error as Error).message);
    return json({ error: 'Webhook processing failed' }, 500);
  }
});
