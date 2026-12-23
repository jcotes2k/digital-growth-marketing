import type { SubscriptionPlan } from "@/types/user-progress";

export const getPlanName = (plan: SubscriptionPlan) => {
  switch (plan) {
    case 'free': return 'Gratis';
    case 'pro': return 'Pro';
    case 'premium': return 'Premium';
    case 'gold': return 'Gold';
  }
};

const PLAN_LEVEL: Record<SubscriptionPlan, number> = { free: 0, pro: 1, premium: 2, gold: 3 };

/** True when `current` includes the tools of `required`. Mirrors supabase/functions/_shared/plan-guard.ts. */
export const planCovers = (current: SubscriptionPlan, required: SubscriptionPlan) =>
  PLAN_LEVEL[current] >= PLAN_LEVEL[required];

/** Days a paid plan keeps working after its end date. Mirrors PAID_GRACE_DAYS in plan-guard.ts. */
export const PAID_GRACE_DAYS = 3;

/** Plan a subscription row grants right now: an expired trial, or a paid plan past its grace days, counts as free. */
export const effectivePlan = (
  sub: { plan?: string | null; is_trial?: boolean | null; expires_at?: string | null } | null | undefined,
  now: Date = new Date(),
): SubscriptionPlan => {
  if (!sub?.plan || !(sub.plan in PLAN_LEVEL)) return 'free';
  if (sub.plan !== 'free' && sub.expires_at) {
    const graceMs = sub.is_trial ? 0 : PAID_GRACE_DAYS * 24 * 60 * 60 * 1000;
    if (new Date(sub.expires_at).getTime() + graceMs < now.getTime()) return 'free';
  }
  return sub.plan as SubscriptionPlan;
};
