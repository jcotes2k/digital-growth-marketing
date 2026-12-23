// Monthly plan prices in USD. Single source of truth for checkout, renewals and commissions.
export const PLAN_PRICES: Record<string, number> = {
  pro: 39,
  premium: 69,
  gold: 89,
};

export function isPaidPlan(plan: unknown): plan is 'pro' | 'premium' | 'gold' {
  return typeof plan === 'string' && Object.prototype.hasOwnProperty.call(PLAN_PRICES, plan);
}
