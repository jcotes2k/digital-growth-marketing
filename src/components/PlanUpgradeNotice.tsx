import { Link } from "react-router-dom";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getPlanName } from "@/lib/plans";
import type { SubscriptionPlan } from "@/types/user-progress";

interface PlanUpgradeNoticeProps {
  tool: string;
  plan: Exclude<SubscriptionPlan, "free">;
}

export const PlanUpgradeNotice = ({ tool, plan }: PlanUpgradeNoticeProps) => (
  <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed p-8 text-center">
    <Lock className="h-6 w-6 text-muted-foreground" aria-hidden="true" />
    <p className="font-medium">{tool} está incluido desde el plan {getPlanName(plan)}.</p>
    <p className="text-sm text-muted-foreground">Mejora tu plan para usar esta herramienta aquí.</p>
    <Button asChild size="sm">
      <Link to={`/checkout?plan=${plan}`}>Ver plan {getPlanName(plan)}</Link>
    </Button>
  </div>
);
