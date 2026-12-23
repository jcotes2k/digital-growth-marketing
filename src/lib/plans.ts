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
