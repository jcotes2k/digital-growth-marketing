import { createClient } from 'npm:@supabase/supabase-js@2';
import { processAffiliateCommission } from '../_shared/affiliate.ts';
import { readWebhookBody, verifyEpaycoPayment } from '../_shared/epayco-verify.ts';
import { PLAN_PRICES } from '../_shared/plans.ts';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

// Public endpoint called by ePayco for each recurring charge. Every charge is
// confirmed against ePayco before the subscription is renewed.
Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: corsHeaders });

  try {
    const body = await readWebhookBody(req);
    const payment = await verifyEpaycoPayment(body);
    const subscriptionRef = body.x_subscription;
    if (!payment || !subscriptionRef || subscriptionRef.length > 100) {
      console.warn('ePayco subscription webhook rejected: payment could not be confirmed');
      return json({ error: 'Payment could not be verified' }, 400);
    }

    const supabase = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);

    const { data: subscription, error: subError } = await supabase
      .from('epayco_subscriptions')
      .select('*')
      .eq('epayco_subscription_id', subscriptionRef)
      .maybeSingle();
    if (subError || !subscription) return json({ error: 'Subscription not found' }, 404);

    // Each charge is applied once, even if ePayco repeats the notification.
    const { data: existing } = await supabase
      .from('payment_transactions')
      .select('id')
      .eq('epayco_ref', payment.ref)
      .maybeSingle();
    if (existing) return json({ success: true, duplicate: true });

    const planPrice = PLAN_PRICES[subscription.plan];
    const testAllowed = !payment.isTest || Deno.env.get('EPAYCO_TEST_MODE') === 'true';
    const amountOk = payment.currency !== 'USD' || !planPrice || payment.amount >= planPrice;
    const isApproved = payment.code === '1' && testAllowed && amountOk;
    const isFailed = payment.code === '2' || payment.code === '4' || (payment.code === '1' && !isApproved);
    if (!isApproved && !isFailed) return json({ success: true, status: 'pending' });

    const { error: transactionError } = await supabase.from('payment_transactions').insert({
      user_id: subscription.user_id,
      epayco_ref: payment.ref,
      plan: subscription.plan,
      amount: payment.amount,
      currency: payment.currency || 'USD',
      status: isApproved ? 'approved' : 'rejected',
      response_data: {
        transaction_id: payment.transactionId,
        code: payment.code,
        reason: payment.reason,
        test: payment.isTest,
        subscription: subscriptionRef,
      },
    });
    if (transactionError) {
      // A concurrent delivery already recorded this charge.
      if (transactionError.code === '23505') return json({ success: true, duplicate: true });
      console.error('Error recording transaction:', transactionError.message);
      return json({ error: 'Could not record payment' }, 500);
    }

    const now = new Date();
    if (isApproved) {
      const newPeriodEnd = new Date(subscription.current_period_end ?? now);
      newPeriodEnd.setMonth(newPeriodEnd.getMonth() + 1);

      const { error: updateSubError } = await supabase
        .from('epayco_subscriptions')
        .update({
          current_period_start: subscription.current_period_end,
          current_period_end: newPeriodEnd.toISOString(),
          status: 'active',
          updated_at: now.toISOString(),
        })
        .eq('id', subscription.id);
      if (updateSubError) console.error('Error updating subscription:', updateSubError.message);

      const { error: userSubError } = await supabase
        .from('user_subscriptions')
        .update({ expires_at: newPeriodEnd.toISOString(), is_active: true, updated_at: now.toISOString() })
        .eq('user_id', subscription.user_id);
      if (userSubError) console.error('Error updating user subscription:', userSubError.message);

      await processAffiliateCommission(
        supabase,
        subscription.user_id,
        subscription.plan,
        planPrice ?? payment.amount,
      );
    } else {
      const { error: updateError } = await supabase
        .from('epayco_subscriptions')
        .update({ status: 'past_due', updated_at: now.toISOString() })
        .eq('id', subscription.id);
      if (updateError) console.error('Error updating subscription status:', updateError.message);
    }

    return json({ success: true, status: isApproved ? 'renewed' : 'failed' });
  } catch (error) {
    console.error('Error processing subscription webhook:', (error as Error).message);
    return json({ error: 'Webhook processing failed' }, 500);
  }
});
