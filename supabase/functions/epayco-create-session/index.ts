import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { requireUser } from '../_shared/auth.ts';
import { isPaidPlan, PLAN_PRICES } from '../_shared/plans.ts';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const PLAN_NAMES: Record<string, string> = { pro: 'Plan PRO', premium: 'Plan PREMIUM', gold: 'Plan GOLD' };

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  const auth = await requireUser(req);
  if (auth instanceof Response) return auth;

  try {
    const body = await req.json().catch(() => ({}));
    const plan = body?.plan;
    const userName = typeof body?.userName === 'string' ? body.userName.slice(0, 120) : '';
    // The buyer is always the signed-in user, never an id sent by the browser.
    const userId = auth.userId;
    const userEmail = auth.email;

    if (!plan || !userEmail) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields: plan' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (!isPaidPlan(plan)) {
      return new Response(
        JSON.stringify({ error: 'Invalid plan selected' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }
    const planConfig = { amount: PLAN_PRICES[plan], name: PLAN_NAMES[plan] };

    const publicKey = Deno.env.get('EPAYCO_PUBLIC_KEY');
    const privateKey = Deno.env.get('EPAYCO_PRIVATE_KEY');
    const pCustId = Deno.env.get('EPAYCO_P_CUST_ID');

    if (!publicKey || !privateKey || !pCustId) {
      console.error('Missing ePayco credentials');
      return new Response(
        JSON.stringify({ error: 'Payment configuration error' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Generate unique invoice number
    const invoiceNumber = `INV-${Date.now()}-${crypto.randomUUID().slice(0, 8)}`;

    // ePayco checkout configuration
    const checkoutData = {
      publicKey,
      pCustId,
      name: planConfig.name,
      description: `Suscripción mensual - ${planConfig.name}`,
      invoice: invoiceNumber,
      currency: 'USD',
      amount: planConfig.amount.toString(),
      taxBase: '0',
      tax: '0',
      country: 'CO',
      lang: 'es',
      external: 'false',
      confirmation: `${Deno.env.get('SUPABASE_URL')}/functions/v1/epayco-webhook`,
      response: `${req.headers.get('origin') || 'https://gwvfdnahoexxjgbghpfo.lovable.app'}/payment/response`,
      nameClient: userName || 'Cliente',
      email: userEmail,
      extra1: userId,
      extra2: plan,
      extra3: invoiceNumber,
      test: Deno.env.get('EPAYCO_TEST_MODE') === 'true' ? 'true' : 'false',
    };


    return new Response(
      JSON.stringify({ 
        success: true, 
        checkoutData,
        invoice: invoiceNumber
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error creating ePayco session:', error);
    return new Response(
      JSON.stringify({ error: 'Failed to create payment session' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});