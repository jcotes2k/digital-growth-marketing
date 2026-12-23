import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { requireUser } from '../_shared/auth.ts';
import { processAffiliateCommission } from '../_shared/affiliate.ts';
import { PLAN_PRICES } from '../_shared/plans.ts';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Plan IDs and prices (these should match what's configured in ePayco)
const PLAN_CONFIG = {
  pro: { id: 'plan_pro_monthly', name: 'Plan Pro', price: PLAN_PRICES.pro, interval: 'month' },
  premium: { id: 'plan_premium_monthly', name: 'Plan Premium', price: PLAN_PRICES.premium, interval: 'month' },
  gold: { id: 'plan_gold_monthly', name: 'Plan Gold', price: PLAN_PRICES.gold, interval: 'month' },
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  const auth = await requireUser(req);
  if (auth instanceof Response) return auth;

  try {
    // The subscriber is always the signed-in user, never an id sent by the browser.
    const userId = auth.userId;
    const userEmail = auth.email;
    const {
      userName,
      plan,
      cardNumber,
      cardExpYear,
      cardExpMonth,
      cardCvc,
      docType,
      docNumber,
      phone,
    } = await req.json();

    const isDigits = (v: unknown, min: number, max: number) =>
      typeof v === 'string' && new RegExp(`^\\d{${min},${max}}$`).test(v);
    if (
      !isDigits(String(cardNumber ?? '').replace(/\s/g, ''), 13, 19) ||
      !isDigits(String(cardExpYear ?? ''), 2, 4) ||
      !isDigits(String(cardExpMonth ?? ''), 1, 2) ||
      !isDigits(String(cardCvc ?? ''), 3, 4) ||
      typeof docNumber !== 'string' || docNumber.length < 4 || docNumber.length > 20
    ) {
      throw new Error('Datos de tarjeta o documento inválidos');
    }

    // Validate plan
    const planConfig = PLAN_CONFIG[plan as keyof typeof PLAN_CONFIG];
    if (!planConfig) {
      throw new Error(`Invalid plan: ${plan}`);
    }

    // Get ePayco credentials
    const publicKey = Deno.env.get('EPAYCO_PUBLIC_KEY');
    const privateKey = Deno.env.get('EPAYCO_PRIVATE_KEY');

    if (!publicKey || !privateKey) {
      throw new Error('ePayco credentials not configured');
    }

    // Create auth header for ePayco REST API
    const authString = btoa(`${publicKey}:${privateKey}`);
    const authHeader = `Basic ${authString}`;

    // Step 1: Create token for the card
    console.log('Step 1: Creating card token...');
    const tokenResponse = await fetch('https://secure.payco.co/token/create', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': authHeader,
      },
      body: JSON.stringify({
        'card[number]': cardNumber,
        'card[exp_year]': cardExpYear,
        'card[exp_month]': cardExpMonth,
        'card[cvc]': cardCvc,
      }),
    });

    const tokenData = await tokenResponse.json();

    if (!tokenData.success || !tokenData.id) {
      throw new Error(tokenData.message || 'Failed to create card token');
    }

    const tokenId = tokenData.id;
    const cardLastFour = cardNumber.slice(-4);
    const cardBrand = tokenData.card?.type || 'unknown';

    // Step 2: Create or get customer
    console.log('Step 2: Creating customer...');
    const customerResponse = await fetch('https://api.secure.payco.co/payment/v1/customer/create', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': authHeader,
      },
      body: JSON.stringify({
        token_card: tokenId,
        name: userName,
        email: userEmail,
        phone: phone,
        default: true,
        doc_type: docType || 'CC',
        doc_number: docNumber,
      }),
    });

    const customerData = await customerResponse.json();

    if (!customerData.success || !customerData.data?.customerId) {
      throw new Error(customerData.message || 'Failed to create customer');
    }

    const customerId = customerData.data.customerId;

    // Step 3: Create subscription
    console.log('Step 3: Creating subscription...');
    const subscriptionResponse = await fetch('https://api.secure.payco.co/recurring/v1/subscription/create', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': authHeader,
      },
      body: JSON.stringify({
        id_plan: planConfig.id,
        customer: customerId,
        token_card: tokenId,
        doc_type: docType || 'CC',
        doc_number: docNumber,
        url_confirmation: `${Deno.env.get('SUPABASE_URL')}/functions/v1/epayco-subscription-webhook`,
        method_confirmation: 'POST',
      }),
    });

    const subscriptionData = await subscriptionResponse.json();

    if (!subscriptionData.success || !subscriptionData.data?.subscriptionId) {
      throw new Error(subscriptionData.message || 'Failed to create subscription');
    }

    const subscriptionId = subscriptionData.data.subscriptionId;

    // Step 4: Save to database
    console.log('Step 4: Saving to database...');
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Calculate period dates
    const now = new Date();
    const periodEnd = new Date();
    periodEnd.setMonth(periodEnd.getMonth() + 1);

    // Insert epayco subscription record
    const { error: subscriptionError } = await supabase
      .from('epayco_subscriptions')
      .insert({
        user_id: userId,
        epayco_subscription_id: subscriptionId,
        epayco_customer_id: customerId,
        epayco_token_id: tokenId,
        plan: plan,
        status: 'active',
        current_period_start: now.toISOString(),
        current_period_end: periodEnd.toISOString(),
        card_last_four: cardLastFour,
        card_brand: cardBrand,
      });

    if (subscriptionError) {
      console.error('Error saving subscription:', subscriptionError);
      throw new Error('Failed to save subscription to database');
    }

    // Update user_subscriptions table
    const { error: userSubError } = await supabase
      .from('user_subscriptions')
      .upsert({
        user_id: userId,
        plan: plan,
        is_active: true,
        is_trial: false,
        started_at: now.toISOString(),
        expires_at: periodEnd.toISOString(),
        updated_at: now.toISOString(),
      }, {
        onConflict: 'user_id'
      });

    if (userSubError) {
      console.error('Error updating user subscription:', userSubError);
    }

    // Process affiliate commission for first payment
    await processAffiliateCommission(supabase, userId, plan, planConfig.price);

    console.log('Subscription created successfully:', subscriptionId);

    return new Response(
      JSON.stringify({
        success: true,
        subscriptionId,
        customerId,
        plan: planConfig.name,
        price: planConfig.price,
        nextBillingDate: periodEnd.toISOString(),
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error creating subscription:', error);
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: (error as Error).message || 'Failed to create subscription' 
      }),
      { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
