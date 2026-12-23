import { createClient } from 'npm:@supabase/supabase-js@2';

export type Plan = 'free' | 'pro' | 'premium' | 'gold';

const PLAN_LEVEL: Record<Plan, number> = { free: 0, pro: 1, premium: 2, gold: 3 };
const PLAN_LABEL: Record<Plan, string> = { free: 'Gratis', pro: 'Pro', premium: 'Premium', gold: 'Gold' };

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers':
    'authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version',
};

/** Days a paid plan keeps working after its end date, so a late renewal notice does not cut access. */
export const PAID_GRACE_DAYS = 3;

/** Plan a subscription row grants right now: an expired trial, or a paid plan past its grace days, counts as free. */
export function effectivePlan(
  sub: { plan?: string | null; is_trial?: boolean | null; expires_at?: string | null } | null,
  now: Date = new Date(),
): Plan {
  if (!sub?.plan || !(sub.plan in PLAN_LEVEL)) return 'free';
  if (sub.plan !== 'free' && sub.expires_at) {
    const graceMs = sub.is_trial ? 0 : PAID_GRACE_DAYS * 24 * 60 * 60 * 1000;
    if (new Date(sub.expires_at).getTime() + graceMs < now.getTime()) return 'free';
  }
  return sub.plan as Plan;
}

export function planCovers(current: Plan, required: Plan): boolean {
  return PLAN_LEVEL[current] >= PLAN_LEVEL[required];
}

/**
 * Returns null when the user's plan (or admin role) covers `required`,
 * otherwise a 403 Response the function must return as-is.
 */
export async function requirePlan(userId: string, required: Plan): Promise<Response | null> {
  if (required === 'free') return null;

  const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);

  const [{ data: sub }, { data: roles }] = await Promise.all([
    admin.from('user_subscriptions').select('plan, is_trial, expires_at').eq('user_id', userId).maybeSingle(),
    admin.from('user_roles').select('role').eq('user_id', userId).eq('role', 'admin').limit(1),
  ]);

  if (roles && roles.length > 0) return null;
  if (planCovers(effectivePlan(sub), required)) return null;

  return new Response(
    JSON.stringify({
      error: `Esta herramienta requiere el plan ${PLAN_LABEL[required]} o superior.`,
      code: 'plan_required',
      requiredPlan: required,
    }),
    { status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
  );
}
