import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Clock, Crown, Lock, Star, Zap } from "lucide-react";
import type { SubscriptionPlan } from "@/types/user-progress";
import { useI18n } from "@/i18n/I18nProvider";

interface PhaseCardProps {
  phaseId: string;
  title: string;
  description: string;
  isUnlocked: boolean;
  isCompleted: boolean;
  onClick: () => void;
  className?: string;
  requiredPlan?: SubscriptionPlan;
  hasRequiredPlan?: boolean;
  isIncludedInPlan?: boolean;
}

const getPlanBadge = (plan: SubscriptionPlan) => {
  switch (plan) {
    case 'pro':
      return <Badge className="bg-primary text-white text-xs shrink-0"><Zap className="h-3 w-3 mr-1" />PRO</Badge>;
    case 'premium':
      return <Badge className="bg-gold-strong text-white text-xs shrink-0"><Crown className="h-3 w-3 mr-1" />PREMIUM</Badge>;
    case 'gold':
      return <Badge className="bg-gradient-to-r from-amber-500 to-yellow-500 text-white text-xs shrink-0"><Star className="h-3 w-3 mr-1" />GOLD</Badge>;
    default:
      return null;
  }
};


export const PhaseCard = ({ phaseId, title, description, isUnlocked, isCompleted, onClick, className = "", requiredPlan, hasRequiredPlan, isIncludedInPlan }: PhaseCardProps) => {
  const { tr } = useI18n();
  const showPlanBadge = requiredPlan && requiredPlan !== 'free';
  const isLockedByPlan = !hasRequiredPlan && requiredPlan && requiredPlan !== 'free';
  const isLockedByProgress = hasRequiredPlan && !isUnlocked && !isCompleted;
  
  // Visual states:
  // 1. Completed: green border, checkmark
  // 2. Unlocked: normal, clickable
  // 3. Included in plan but locked by progress: dashed border, clock icon, "Próximamente"
  // 4. Not in plan: grayed out, lock icon, "Upgrade"
  
  return (
    <Card 
      className={`transition-all ${
        isCompleted 
          ? 'border-green-500 border-2 bg-green-50/50 dark:bg-green-950/20' 
          : isUnlocked 
            ? 'cursor-pointer hover:shadow-lg hover:scale-[1.02]' 
            : isLockedByProgress
              ? 'border-dashed border-2 border-primary/50 opacity-80 bg-primary/5'
              : 'opacity-40 cursor-not-allowed border-muted'
      } ${className}`}
      onClick={isUnlocked ? onClick : undefined}
    >
      <CardHeader className="p-4">
        <div className="flex items-center justify-between gap-2">
          <CardTitle className="flex items-center gap-2 text-base">
            {isCompleted ? (
              <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0" />
            ) : isUnlocked ? (
              <div className="h-5 w-5 rounded-full border-2 border-primary flex-shrink-0" />
            ) : isLockedByProgress ? (
              <Clock className="h-5 w-5 text-primary flex-shrink-0" />
            ) : (
              <Lock className="h-5 w-5 text-muted-foreground flex-shrink-0" />
            )}
            <span className="line-clamp-1">{tr(title)}</span>
          </CardTitle>
          <div className="flex gap-1 flex-wrap justify-end">
            {isCompleted && (
              <Badge className="bg-green-500 text-xs shrink-0">✓</Badge>
            )}
            {isLockedByProgress && (
              <Badge variant="outline" className="text-xs shrink-0 border-primary text-primary">{tr("Próximamente")}</Badge>
            )}
            {isLockedByPlan && (
              <Badge variant="destructive" className="text-xs shrink-0">Upgrade</Badge>
            )}
            {showPlanBadge && requiredPlan && getPlanBadge(requiredPlan)}
          </div>
        </div>
        <CardDescription className="text-sm line-clamp-2">
          {isLockedByProgress 
            ? tr("Completa las fases anteriores para desbloquear")
            : tr(description)
          }
        </CardDescription>
      </CardHeader>
    </Card>
  );
};
