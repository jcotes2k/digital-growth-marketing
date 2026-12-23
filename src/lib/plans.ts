import type { SubscriptionPlan } from "@/types/user-progress";

export const getPlanName = (plan: SubscriptionPlan) => {
  switch (plan) {
    case 'free': return 'Gratis';
    case 'pro': return 'Pro';
    case 'premium': return 'Premium';
    case 'gold': return 'Gold';
  }
};
