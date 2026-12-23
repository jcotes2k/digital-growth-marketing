import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { effectivePlan, planCovers } from "@/lib/plans";
import type { SubscriptionPlan } from "@/types/user-progress";

/** The signed-in user's current plan, for tools embedded outside their own phase. Admins cover every plan. */
export function usePlanAccess() {
  const { data, isLoading } = useQuery({
    queryKey: ["plan-access"],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return { plan: "free" as SubscriptionPlan, isAdmin: false };
      const [sub, role] = await Promise.all([
        supabase.from("user_subscriptions").select("plan, is_trial, expires_at").eq("user_id", user.id).maybeSingle(),
        supabase.from("user_roles").select("role").eq("user_id", user.id).eq("role", "admin").maybeSingle(),
      ]);
      return {
        plan: effectivePlan(sub.data),
        isAdmin: !!role.data,
      };
    },
  });

  const covers = (required: SubscriptionPlan) => !!data && (data.isAdmin || planCovers(data.plan, required));
  return { covers, isLoading };
}
