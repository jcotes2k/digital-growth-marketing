import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AI_AGENTS, AGENT_TEAMS } from "@/types/ai-agents";
import { getAgentIcon } from "@/lib/agent-icons";
import { PlatformDocumentationPDF } from "@/components/PlatformDocumentationPDF";
import { NotificationCenter } from "@/components/NotificationCenter";
import { GlobalSearch } from "@/components/GlobalSearch";
import { OnboardingTour } from "@/components/OnboardingTour";
import { SmartRecommender } from "@/components/SmartRecommender";
import { Palette, Image as ImageIcon, Workflow, Store } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { useUserProgress } from "@/hooks/use-user-progress";
import { useTrial } from "@/hooks/use-trial";
import LandingPage from "@/components/landing/LandingPage";
import { Lock, CheckCircle2, Award, Crown, Zap, Star, LogOut, User, Clock, Gift, Timer, Shield, FileText } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import type { SubscriptionPlan } from "@/types/user-progress";

import { PhaseView } from "@/components/home/PhaseView";
import { PhaseCard } from "@/components/home/PhaseCard";
import { getPlanName } from "@/lib/plans";
import type { Phase } from "@/types/phase";
import { BrandLogo } from "@/components/site/BrandLogo";
import { LanguageSwitcher } from "@/i18n/LanguageSwitcher";
import { SharedTeamsLink } from "@/components/home/SharedTeamsLink";
import { useI18n } from "@/i18n/I18nProvider";

const Index = () => {
  const [currentPhase, setCurrentPhase] = useState<Phase>('menu');
  const [selectedAgentId, setSelectedAgentId] = useState<string | undefined>(undefined);
  const [trialCode, setTrialCode] = useState('');
  const { toast } = useToast();
  const navigate = useNavigate();
  const { tr } = useI18n();
  
  const {
    isPhaseUnlocked,
    isPhaseCompleted,
    markPhaseComplete,
    getCompletionPercentage,
    getRequiredPlanForPhase,
    hasRequiredPlan,
    isPhaseIncludedInPlan,
    subscription,
    user,
    isLoading,
    isAdmin,
    loadProgress,
    trackToolUsage,
  } = useUserProgress();

  const { activateTrial, isActivating, getRemainingDays } = useTrial();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast({
      title: "Sesión cerrada",
      description: "Has cerrado sesión correctamente",
    });
    navigate('/auth');
  };

  const handleActivateTrial = async () => {
    const result = await activateTrial(trialCode || undefined);
    if (result.success) {
      setTrialCode('');
      await loadProgress();
    } else {
      toast({
        title: "Error",
        description: result.error || "No se pudo activar la prueba",
        variant: "destructive",
      });
    }
  };

  const remainingDays = subscription?.is_trial && subscription?.expires_at 
    ? getRemainingDays(subscription.expires_at) 
    : null;

  const handlePhaseClick = (phaseId: string) => {
    if (!isPhaseUnlocked(phaseId)) {
      const requiredPlan = getRequiredPlanForPhase(phaseId);
      const hasPlan = hasRequiredPlan(phaseId);
      
      if (requiredPlan && !hasPlan) {
        toast({
          title: "Actualiza tu plan",
          description: `Esta función requiere el plan ${getPlanName(requiredPlan)}`,
          variant: "destructive",
        });
      } else {
        toast({
          title: "Fase bloqueada",
          description: "Completa las fases anteriores para desbloquear esta",
          variant: "destructive",
        });
      }
      return;
    }
    // Track tool usage
    trackToolUsage(phaseId);
    setCurrentPhase(phaseId as Phase);
  };

  const handleCompletePhase = async () => {
    if (currentPhase !== 'menu') {
      await markPhaseComplete(currentPhase);
    }
  };

  const renderPhase = () => {
    if (currentPhase !== 'menu') {
      return (
        <PhaseView
          phase={currentPhase}
          isAgencyUnlocked={isPhaseUnlocked('ai-agency')}
          selectedAgentId={selectedAgentId}
          onBack={() => { setCurrentPhase('menu'); setSelectedAgentId(undefined); }}
        />
      );
    }
    {
        const completionPercentage = getCompletionPercentage();

        return (
          <div className="min-h-screen bg-background p-6">
            <div className="max-w-7xl mx-auto">
              {/* Progress Header */}
              {user && (
                <div className="mb-8 p-6 bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg border-2 border-primary/20">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h2 className="text-2xl font-bold flex items-center gap-2">
                        <Award className="h-6 w-6 text-primary" />
                        {tr("Tu Progreso")}
                      </h2>
                      <p className="text-muted-foreground mt-1">
                        {completionPercentage}% {tr("completado")}
                      </p>
                    </div>
                    <div className="flex flex-col sm:flex-row items-end sm:items-center gap-3">
                      {/* User info */}
                      <div className="flex items-center gap-2 text-sm">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">{user.email}</span>
                      </div>
                      
                      {subscription && (
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-muted-foreground">Plan:</span>
                          {subscription.plan === 'free' ? (
                            <Badge variant="outline">{tr("Gratis")}</Badge>
                          ) : subscription.plan === 'pro' ? (
                            <Badge className="bg-primary"><Zap className="h-3 w-3 mr-1" />Pro</Badge>
                          ) : subscription.plan === 'premium' ? (
                            <Badge className="bg-gold-strong"><Crown className="h-3 w-3 mr-1" />Premium</Badge>
                          ) : (
                            <Badge className="bg-gradient-to-r from-amber-500 to-yellow-500"><Star className="h-3 w-3 mr-1" />Gold</Badge>
                          )}
                          {/* Trial badge with remaining days */}
                          {subscription.is_trial && remainingDays !== null && (
                            <Badge variant="outline" className="bg-amber-100 text-amber-800 border-amber-300">
                              <Timer className="h-3 w-3 mr-1" />
                              Trial: {remainingDays} {remainingDays === 1 ? tr('día') : tr('días')}
                            </Badge>
                          )}
                        </div>
                      )}
                      
                      {subscription && subscription.plan !== 'gold' && !subscription.is_trial && (
                        <Button asChild size="sm" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                          <Link to="/checkout?plan=gold">
                            <Crown className="h-4 w-4 mr-1" />
                            {tr("Cambiar Plan")}
                          </Link>
                        </Button>
                      )}

                      <SharedTeamsLink />

                      {/* Admin link */}
                      {isAdmin && (
                        <>
                          <Button asChild size="sm" variant="outline" className="border-amber-500 text-amber-600 hover:bg-amber-500 hover:text-white">
                            <Link to="/admin">
                              <Shield className="h-4 w-4 mr-1" />
                              Admin
                            </Link>
                          </Button>
                        </>
                      )}
                      
                      {/* Logout button */}
                      <Button 
                        size="sm" 
                        variant="ghost" 
                        onClick={handleLogout}
                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        <LogOut className="h-4 w-4 mr-1" />
                        {tr("Salir")}
                      </Button>
                    </div>
                  </div>
                  <Progress value={completionPercentage} className="h-3" />
                </div>
              )}

              {user && (
                <div className="mb-6">
                  <SmartRecommender onAction={goToPhase} />
                </div>
              )}

              {/* Trial Banner for FREE users without trial */}
              {user && subscription && subscription.plan === 'free' && !subscription.trial_code && (
                <Card className="mb-6 bg-gradient-to-r from-amber-500/10 to-yellow-500/10 border-amber-500/30 border-2">
                  <CardContent className="py-4">
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                      <div className="flex items-start gap-3">
                        <Gift className="h-8 w-8 text-amber-500 flex-shrink-0 mt-1" />
                        <div>
                          <h3 className="font-bold text-lg flex items-center gap-2">
                            {tr("⭐ Prueba GOLD por 7 días GRATIS")}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {tr("Accede a TODAS las herramientas sin pagar. Sin tarjeta de crédito.")}
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
                        <Input 
                          placeholder={tr("Código (opcional)")} 
                          className="w-full sm:w-32"
                          value={trialCode}
                          onChange={(e) => setTrialCode(e.target.value)}
                        />
                        <Button 
                          onClick={handleActivateTrial}
                          disabled={isActivating}
                          className="bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-white"
                        >
                          <Star className="h-4 w-4 mr-1" />
                          {isActivating ? tr('Activando...') : tr('Activar Prueba')}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              <div className="mb-8 text-center">
                <h1 className="text-4xl font-bold mb-4">{tr("Plataforma de Marketing de Contenido")}</h1>
                <p className="text-xl text-muted-foreground mb-4">
                  {user ? tr("Completa las fases en orden para desbloquear nuevas herramientas") : "Inicia sesión o crea una cuenta para guardar tu progreso"}
                </p>
                {!user && (
                  <div className="flex justify-center gap-4">
                    <Button asChild size="lg" variant="default">
                      <Link to="/auth">Iniciar Sesión</Link>
                    </Button>
                    <Button asChild size="lg" variant="outline">
                      <Link to="/register">Crear Cuenta</Link>
                    </Button>
                  </div>
                )}
              </div>

              {/* Legend for visual states */}
              {user && subscription && (
                <div className="mb-6 p-4 bg-muted/50 rounded-lg border">
                  <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                      <span>{tr("Completada")}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-4 w-4 rounded-full border-2 border-primary" />
                      <span>{tr("Lista para usar")}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-primary" />
                      <span className="text-primary font-medium">{tr("Incluida en tu plan (completa fases previas)")}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Lock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">{tr("Requiere upgrade")}</span>
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-6">
                {/* Core Phases */}
                <div>
                  <h3 className="text-lg font-semibold mb-3">{tr("Cerebro del Negocio")} <Badge variant="outline" className="ml-2">{tr("Gratis")}</Badge></h3>
                  <div className="grid md:grid-cols-3 gap-4">
                    <PhaseCard phaseId="business-canvas" title="Business Canvas" description="Modelo de negocio" isUnlocked={isPhaseUnlocked('business-canvas')} isCompleted={isPhaseCompleted('business-canvas')} onClick={() => handlePhaseClick('business-canvas')} isIncludedInPlan={isPhaseIncludedInPlan('business-canvas')} hasRequiredPlan={hasRequiredPlan('business-canvas')} />
                    <PhaseCard phaseId="buyer-persona" title="Buyer Persona" description="Define tu cliente ideal" isUnlocked={isPhaseUnlocked('buyer-persona')} isCompleted={isPhaseCompleted('buyer-persona')} onClick={() => handlePhaseClick('buyer-persona')} isIncludedInPlan={isPhaseIncludedInPlan('buyer-persona')} hasRequiredPlan={hasRequiredPlan('buyer-persona')} />
                    <PhaseCard phaseId="product-roadmap" title="Product Roadmap" description="Planificación de producto" isUnlocked={isPhaseUnlocked('product-roadmap')} isCompleted={isPhaseCompleted('product-roadmap')} onClick={() => handlePhaseClick('product-roadmap')} isIncludedInPlan={isPhaseIncludedInPlan('product-roadmap')} hasRequiredPlan={hasRequiredPlan('product-roadmap')} />
                    <PhaseCard phaseId="content-strategy" title="Estrategia de Contenido" description="Define tu estrategia" isUnlocked={isPhaseUnlocked('content-strategy')} isCompleted={isPhaseCompleted('content-strategy')} onClick={() => handlePhaseClick('content-strategy')} isIncludedInPlan={isPhaseIncludedInPlan('content-strategy')} hasRequiredPlan={hasRequiredPlan('content-strategy')} />
                    <PhaseCard phaseId="intelligent-content-strategy" title="Estrategia Inteligente" description="Estrategia con IA" isUnlocked={isPhaseUnlocked('intelligent-content-strategy')} isCompleted={isPhaseCompleted('intelligent-content-strategy')} onClick={() => handlePhaseClick('intelligent-content-strategy')} isIncludedInPlan={isPhaseIncludedInPlan('intelligent-content-strategy')} hasRequiredPlan={hasRequiredPlan('intelligent-content-strategy')} />
                    <PhaseCard phaseId="analytics-insights" title="Analytics & Insights" description="Análisis profundo" isUnlocked={isPhaseUnlocked('analytics-insights')} isCompleted={isPhaseCompleted('analytics-insights')} onClick={() => handlePhaseClick('analytics-insights')} isIncludedInPlan={isPhaseIncludedInPlan('analytics-insights')} hasRequiredPlan={hasRequiredPlan('analytics-insights')} />
                  </div>
                </div>

                {/* Content Tools - PRO */}
                <div>
                  <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                    {tr("Herramientas de Contenido")}
                    <Badge className="bg-primary text-white"><Zap className="h-3 w-3 mr-1" />PRO</Badge>
                  </h3>
                  <div className="grid md:grid-cols-4 gap-4">
                    <PhaseCard phaseId="content-generator" title="Generador" description="Crea contenido con IA" isUnlocked={isPhaseUnlocked('content-generator')} isCompleted={isPhaseCompleted('content-generator')} onClick={() => handlePhaseClick('content-generator')} className="border-primary/30" requiredPlan={getRequiredPlanForPhase('content-generator') || 'free'} hasRequiredPlan={hasRequiredPlan('content-generator')} isIncludedInPlan={isPhaseIncludedInPlan('content-generator')} />
                    <PhaseCard phaseId="editorial-calendar" title="Calendario" description="Planifica contenido" isUnlocked={isPhaseUnlocked('editorial-calendar')} isCompleted={isPhaseCompleted('editorial-calendar')} onClick={() => handlePhaseClick('editorial-calendar')} className="border-primary/30" requiredPlan={getRequiredPlanForPhase('editorial-calendar') || 'free'} hasRequiredPlan={hasRequiredPlan('editorial-calendar')} isIncludedInPlan={isPhaseIncludedInPlan('editorial-calendar')} />
                    <PhaseCard phaseId="competitor-analyzer" title="Competencia" description="Análisis competitivo" isUnlocked={isPhaseUnlocked('competitor-analyzer')} isCompleted={isPhaseCompleted('competitor-analyzer')} onClick={() => handlePhaseClick('competitor-analyzer')} className="border-primary/30" requiredPlan={getRequiredPlanForPhase('competitor-analyzer') || 'free'} hasRequiredPlan={hasRequiredPlan('competitor-analyzer')} isIncludedInPlan={isPhaseIncludedInPlan('competitor-analyzer')} />
                    <PhaseCard phaseId="content-atomizer-basic" title="Atomización (5)" description="Convierte en 5 formatos" isUnlocked={isPhaseUnlocked('content-atomizer-basic')} isCompleted={isPhaseCompleted('content-atomizer-basic')} onClick={() => handlePhaseClick('content-atomizer-basic')} className="border-primary/30" requiredPlan={getRequiredPlanForPhase('content-atomizer-basic') || 'free'} hasRequiredPlan={hasRequiredPlan('content-atomizer-basic')} isIncludedInPlan={isPhaseIncludedInPlan('content-atomizer-basic')} />
                    <PhaseCard phaseId="virality-predictor" title="Predictor Viral" description="Predice engagement" isUnlocked={isPhaseUnlocked('virality-predictor')} isCompleted={isPhaseCompleted('virality-predictor')} onClick={() => handlePhaseClick('virality-predictor')} className="border-primary/30" requiredPlan={getRequiredPlanForPhase('virality-predictor') || 'free'} hasRequiredPlan={hasRequiredPlan('virality-predictor')} isIncludedInPlan={isPhaseIncludedInPlan('virality-predictor')} />
                    <PhaseCard phaseId="interactive-content" title="Interactivo" description="Quiz, calculadoras" isUnlocked={isPhaseUnlocked('interactive-content')} isCompleted={isPhaseCompleted('interactive-content')} onClick={() => handlePhaseClick('interactive-content')} className="border-primary/30" requiredPlan={getRequiredPlanForPhase('interactive-content') || 'free'} hasRequiredPlan={hasRequiredPlan('interactive-content')} isIncludedInPlan={isPhaseIncludedInPlan('interactive-content')} />
                    <PhaseCard phaseId="evergreen-recycler" title="Reciclador" description="Recicla contenido" isUnlocked={isPhaseUnlocked('evergreen-recycler')} isCompleted={isPhaseCompleted('evergreen-recycler')} onClick={() => handlePhaseClick('evergreen-recycler')} className="border-primary/30" requiredPlan={getRequiredPlanForPhase('evergreen-recycler') || 'free'} hasRequiredPlan={hasRequiredPlan('evergreen-recycler')} isIncludedInPlan={isPhaseIncludedInPlan('evergreen-recycler')} />
                  </div>
                </div>

                {/* Advanced Tools - PREMIUM */}
                <div>
                  <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                    {tr("Herramientas Avanzadas")}
                    <Badge className="bg-gold-strong text-white"><Crown className="h-3 w-3 mr-1" />PREMIUM</Badge>
                  </h3>
                  <div className="grid md:grid-cols-4 gap-4">
                    <PhaseCard phaseId="realtime-dashboard" title="Dashboard" description="Tus métricas reales" isUnlocked={isPhaseUnlocked('realtime-dashboard')} isCompleted={isPhaseCompleted('realtime-dashboard')} onClick={() => handlePhaseClick('realtime-dashboard')} className="border-gold/30" requiredPlan={getRequiredPlanForPhase('realtime-dashboard') || 'free'} hasRequiredPlan={hasRequiredPlan('realtime-dashboard')} isIncludedInPlan={isPhaseIncludedInPlan('realtime-dashboard')} />
                    <PhaseCard phaseId="revenue-attribution" title="Revenue" description="ROI por contenido" isUnlocked={isPhaseUnlocked('revenue-attribution')} isCompleted={isPhaseCompleted('revenue-attribution')} onClick={() => handlePhaseClick('revenue-attribution')} className="border-gold/30" requiredPlan={getRequiredPlanForPhase('revenue-attribution') || 'free'} hasRequiredPlan={hasRequiredPlan('revenue-attribution')} isIncludedInPlan={isPhaseIncludedInPlan('revenue-attribution')} />
                    <PhaseCard phaseId="approval-system" title="Aprobaciones" description="Workflow de revisión" isUnlocked={isPhaseUnlocked('approval-system')} isCompleted={isPhaseCompleted('approval-system')} onClick={() => handlePhaseClick('approval-system')} className="border-gold/30" requiredPlan={getRequiredPlanForPhase('approval-system') || 'free'} hasRequiredPlan={hasRequiredPlan('approval-system')} isIncludedInPlan={isPhaseIncludedInPlan('approval-system')} />
                    <PhaseCard phaseId="team-collaboration" title="Colaboración" description="Trabajo en equipo" isUnlocked={isPhaseUnlocked('team-collaboration')} isCompleted={isPhaseCompleted('team-collaboration')} onClick={() => handlePhaseClick('team-collaboration')} className="border-gold/30" requiredPlan={getRequiredPlanForPhase('team-collaboration') || 'free'} hasRequiredPlan={hasRequiredPlan('team-collaboration')} isIncludedInPlan={isPhaseIncludedInPlan('team-collaboration')} />
                    <PhaseCard phaseId="sentiment-analysis" title="Sentimientos" description="Análisis con IA" isUnlocked={isPhaseUnlocked('sentiment-analysis')} isCompleted={isPhaseCompleted('sentiment-analysis')} onClick={() => handlePhaseClick('sentiment-analysis')} className="border-gold/30" requiredPlan={getRequiredPlanForPhase('sentiment-analysis') || 'free'} hasRequiredPlan={hasRequiredPlan('sentiment-analysis')} isIncludedInPlan={isPhaseIncludedInPlan('sentiment-analysis')} />
                    <PhaseCard phaseId="content-fatigue" title="Fatiga" description="Detecta saturación" isUnlocked={isPhaseUnlocked('content-fatigue')} isCompleted={isPhaseCompleted('content-fatigue')} onClick={() => handlePhaseClick('content-fatigue')} className="border-gold/30" requiredPlan={getRequiredPlanForPhase('content-fatigue') || 'free'} hasRequiredPlan={hasRequiredPlan('content-fatigue')} isIncludedInPlan={isPhaseIncludedInPlan('content-fatigue')} />
                    <PhaseCard phaseId="ai-image-bank" title="Imágenes IA" description="Genera imágenes" isUnlocked={isPhaseUnlocked('ai-image-bank')} isCompleted={isPhaseCompleted('ai-image-bank')} onClick={() => handlePhaseClick('ai-image-bank')} className="border-gold/30" requiredPlan={getRequiredPlanForPhase('ai-image-bank') || 'free'} hasRequiredPlan={hasRequiredPlan('ai-image-bank')} isIncludedInPlan={isPhaseIncludedInPlan('ai-image-bank')} />
                    <PhaseCard phaseId="hashtag-generator" title="Hashtags" description="Genera hashtags" isUnlocked={isPhaseUnlocked('hashtag-generator')} isCompleted={isPhaseCompleted('hashtag-generator')} onClick={() => handlePhaseClick('hashtag-generator')} className="border-gold/30" requiredPlan={getRequiredPlanForPhase('hashtag-generator') || 'free'} hasRequiredPlan={hasRequiredPlan('hashtag-generator')} isIncludedInPlan={isPhaseIncludedInPlan('hashtag-generator')} />
                    <PhaseCard phaseId="post-templates" title="Templates" description="Plantillas de posts" isUnlocked={isPhaseUnlocked('post-templates')} isCompleted={isPhaseCompleted('post-templates')} onClick={() => handlePhaseClick('post-templates')} className="border-gold/30" requiredPlan={getRequiredPlanForPhase('post-templates') || 'free'} hasRequiredPlan={hasRequiredPlan('post-templates')} isIncludedInPlan={isPhaseIncludedInPlan('post-templates')} />
                    <PhaseCard phaseId="post-scheduler" title="Programación" description="Programa posts" isUnlocked={isPhaseUnlocked('post-scheduler')} isCompleted={isPhaseCompleted('post-scheduler')} onClick={() => handlePhaseClick('post-scheduler')} className="border-gold/30" requiredPlan={getRequiredPlanForPhase('post-scheduler') || 'free'} hasRequiredPlan={hasRequiredPlan('post-scheduler')} isIncludedInPlan={isPhaseIncludedInPlan('post-scheduler')} />
                    <PhaseCard phaseId="reports-roi" title="Reportes" description="Resultados reales y ROI" isUnlocked={isPhaseUnlocked('reports-roi')} isCompleted={isPhaseCompleted('reports-roi')} onClick={() => handlePhaseClick('reports-roi')} className="border-gold/30" requiredPlan={getRequiredPlanForPhase('reports-roi') || 'free'} hasRequiredPlan={hasRequiredPlan('reports-roi')} isIncludedInPlan={isPhaseIncludedInPlan('reports-roi')} />
                    <PhaseCard phaseId="video-script-generator" title="Videos" description="Scripts y storyboards" isUnlocked={isPhaseUnlocked('video-script-generator')} isCompleted={isPhaseCompleted('video-script-generator')} onClick={() => handlePhaseClick('video-script-generator')} className="border-gold/30" requiredPlan={getRequiredPlanForPhase('video-script-generator') || 'free'} hasRequiredPlan={hasRequiredPlan('video-script-generator')} isIncludedInPlan={isPhaseIncludedInPlan('video-script-generator')} />
                    <PhaseCard phaseId="podcast-generator" title="Podcasts" description="Guiones y estructura" isUnlocked={isPhaseUnlocked('podcast-generator')} isCompleted={isPhaseCompleted('podcast-generator')} onClick={() => handlePhaseClick('podcast-generator')} className="border-gold/30" requiredPlan={getRequiredPlanForPhase('podcast-generator') || 'free'} hasRequiredPlan={hasRequiredPlan('podcast-generator')} isIncludedInPlan={isPhaseIncludedInPlan('podcast-generator')} />
                    <PhaseCard phaseId="voice-cloning" title="Voice Cloning" description="Audio con ElevenLabs" isUnlocked={isPhaseUnlocked('voice-cloning')} isCompleted={isPhaseCompleted('voice-cloning')} onClick={() => handlePhaseClick('voice-cloning')} className="border-gold/30" requiredPlan={getRequiredPlanForPhase('voice-cloning') || 'free'} hasRequiredPlan={hasRequiredPlan('voice-cloning')} isIncludedInPlan={isPhaseIncludedInPlan('voice-cloning')} />
                    <PhaseCard phaseId="article-generator" title="Artículos" description="Blog y LinkedIn" isUnlocked={isPhaseUnlocked('article-generator')} isCompleted={isPhaseCompleted('article-generator')} onClick={() => handlePhaseClick('article-generator')} className="border-gold/30" requiredPlan={getRequiredPlanForPhase('article-generator') || 'free'} hasRequiredPlan={hasRequiredPlan('article-generator')} isIncludedInPlan={isPhaseIncludedInPlan('article-generator')} />
                    <PhaseCard phaseId="seo-analyzer" title="SEO" description="Optimización buscadores" isUnlocked={isPhaseUnlocked('seo-analyzer')} isCompleted={isPhaseCompleted('seo-analyzer')} onClick={() => handlePhaseClick('seo-analyzer')} className="border-gold/30" requiredPlan={getRequiredPlanForPhase('seo-analyzer') || 'free'} hasRequiredPlan={hasRequiredPlan('seo-analyzer')} isIncludedInPlan={isPhaseIncludedInPlan('seo-analyzer')} />
                    <PhaseCard phaseId="aeo-analyzer" title="AEO" description="Optimización para IA" isUnlocked={isPhaseUnlocked('aeo-analyzer')} isCompleted={isPhaseCompleted('aeo-analyzer')} onClick={() => handlePhaseClick('aeo-analyzer')} className="border-gold/30" requiredPlan={getRequiredPlanForPhase('aeo-analyzer') || 'free'} hasRequiredPlan={hasRequiredPlan('aeo-analyzer')} isIncludedInPlan={isPhaseIncludedInPlan('aeo-analyzer')} />
                    <PhaseCard phaseId="content-atomizer-advanced" title="Atomización (15)" description="Convierte en 15 formatos" isUnlocked={isPhaseUnlocked('content-atomizer-advanced')} isCompleted={isPhaseCompleted('content-atomizer-advanced')} onClick={() => handlePhaseClick('content-atomizer-advanced')} className="border-gold/30" requiredPlan={getRequiredPlanForPhase('content-atomizer-advanced') || 'free'} hasRequiredPlan={hasRequiredPlan('content-atomizer-advanced')} isIncludedInPlan={isPhaseIncludedInPlan('content-atomizer-advanced')} />
                    <PhaseCard phaseId="pre-viral-trends" title="Tendencias" description="Pre-viral 24-48h" isUnlocked={isPhaseUnlocked('pre-viral-trends')} isCompleted={isPhaseCompleted('pre-viral-trends')} onClick={() => handlePhaseClick('pre-viral-trends')} className="border-gold/30" requiredPlan={getRequiredPlanForPhase('pre-viral-trends') || 'free'} hasRequiredPlan={hasRequiredPlan('pre-viral-trends')} isIncludedInPlan={isPhaseIncludedInPlan('pre-viral-trends')} />
                  </div>
                </div>

                {/* AI Agents - GOLD */}
                <div>
                  <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                    <Star className="h-5 w-5 text-amber-500" />
                    {tr("Agentes IA Especializados")}
                    <Badge className="bg-gradient-to-r from-amber-500 to-yellow-500 text-white"><Star className="h-3 w-3 mr-1" />GOLD</Badge>
                    <Badge variant="outline" className="border-amber-500/50 text-amber-600">{tr("17+ Especialistas 24/7")}</Badge>
                  </h3>
                  {AGENT_TEAMS.map((team) => {
                    const teamAgents = AI_AGENTS.filter(a => a.team === team.id);
                    const agencyUnlocked = isPhaseUnlocked('ai-agency');
                    const agencyIncluded = isPhaseIncludedInPlan('ai-agency');
                    const agencyCompleted = isPhaseCompleted('ai-agency');
                    const lockedByProgress = agencyIncluded && !agencyUnlocked && !agencyCompleted;
                    const lockedByPlan = !agencyIncluded;

                    return (
                      <div key={team.id} className="mb-4">
                        <h4 className="text-sm font-medium text-muted-foreground mb-2">{tr(team.name)}</h4>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                          {teamAgents.map((agent) => {
                            const IconComp = getAgentIcon(agent.icon);
                            const colorMap: Record<string, { bg: string; text: string; border: string }> = {
                              amber: { bg: 'bg-amber-500/10', text: 'text-amber-500', border: 'border-amber-500/30' },
                              blue: { bg: 'bg-primary/10', text: 'text-primary', border: 'border-primary/30' },
                              purple: { bg: 'bg-gold/10', text: 'text-gold-strong', border: 'border-gold/30' },
                              pink: { bg: 'bg-gold/10', text: 'text-gold-strong', border: 'border-gold/30' },
                              green: { bg: 'bg-green-500/10', text: 'text-green-500', border: 'border-green-500/30' },
                              orange: { bg: 'bg-orange-500/10', text: 'text-orange-500', border: 'border-orange-500/30' },
                              emerald: { bg: 'bg-emerald-500/10', text: 'text-emerald-500', border: 'border-emerald-500/30' },
                              cyan: { bg: 'bg-primary/10', text: 'text-primary', border: 'border-primary/30' },
                              yellow: { bg: 'bg-yellow-500/10', text: 'text-yellow-500', border: 'border-yellow-500/30' },
                              violet: { bg: 'bg-gold/10', text: 'text-gold-strong', border: 'border-gold/30' },
                              indigo: { bg: 'bg-primary/10', text: 'text-primary', border: 'border-primary/30' },
                              teal: { bg: 'bg-gold/10', text: 'text-gold-strong', border: 'border-gold/30' },
                              rose: { bg: 'bg-gold/10', text: 'text-gold-strong', border: 'border-gold/30' },
                              fuchsia: { bg: 'bg-gold/10', text: 'text-gold-strong', border: 'border-gold/30' },
                              red: { bg: 'bg-red-500/10', text: 'text-red-500', border: 'border-red-500/30' },
                              slate: { bg: 'bg-slate-500/10', text: 'text-slate-500', border: 'border-slate-500/30' },
                              sky: { bg: 'bg-primary/10', text: 'text-primary', border: 'border-primary/30' },
                            };
                            const colors = colorMap[agent.color] || colorMap.amber;
                            const canClick = agencyUnlocked && (!agent.isAnnualOnly);

                            return (
                              <Card
                                key={agent.id}
                                className={`transition-all ${colors.border} border ${
                                  canClick
                                    ? 'cursor-pointer hover:shadow-md hover:scale-[1.02]'
                                    : lockedByProgress
                                      ? 'border-dashed opacity-80'
                                      : lockedByPlan
                                        ? 'opacity-40 cursor-not-allowed'
                                        : 'opacity-60'
                                }`}
                                onClick={canClick ? () => { setSelectedAgentId(agent.id); handlePhaseClick('ai-agency'); } : undefined}
                              >
                                <CardContent className="p-3 flex items-start gap-3">
                                  <div className={`p-2 rounded-lg ${colors.bg} shrink-0`}>
                                    <IconComp className={`h-5 w-5 ${colors.text}`} />
                                  </div>
                                  <div className="min-w-0 flex-1">
                                    <p className="font-semibold text-sm truncate">{agent.name}</p>
                                    <p className="text-xs text-muted-foreground line-clamp-1">{agent.title}</p>
                                  </div>
                                  <div className="flex flex-col gap-1 shrink-0">
                                    {agent.isAnnualOnly && (
                                      <Badge className="text-[10px] px-1.5 py-0 bg-gradient-to-r from-amber-500 to-yellow-500 text-white">{tr("Anual")}</Badge>
                                    )}
                                    {lockedByPlan && (
                                      <Badge variant="destructive" className="text-[10px] px-1.5 py-0">Upgrade</Badge>
                                    )}
                                    {lockedByProgress && !lockedByPlan && (
                                      <Badge variant="outline" className="text-[10px] px-1.5 py-0 border-amber-500 text-amber-600">{tr("Pronto")}</Badge>
                                    )}
                                  </div>
                                </CardContent>
                              </Card>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Productividad y Extras - Disponible para todos */}
                <div>
                  <h3 className="text-lg font-semibold mb-3 flex items-center gap-2" data-tour="extras">
                    <Palette className="h-5 w-5 text-primary" />
                    {tr("Productividad y Extras")}
                    <Badge variant="outline">{tr("Incluido")}</Badge>
                  </h3>
                  <div className="grid md:grid-cols-4 gap-4">
                    <Card className="cursor-pointer hover:shadow-lg hover:scale-[1.02] transition-all" onClick={() => goToPhase('brand-kit')}>
                      <CardHeader className="p-4"><CardTitle className="flex items-center gap-2 text-base"><Palette className="h-5 w-5 text-primary" />Brand Kit</CardTitle><CardDescription>{tr("Colores, fuentes y tono centralizados")}</CardDescription></CardHeader>
                    </Card>
                    <Card className="cursor-pointer hover:shadow-lg hover:scale-[1.02] transition-all" onClick={() => goToPhase('visual-editor')}>
                      <CardHeader className="p-4"><CardTitle className="flex items-center gap-2 text-base"><ImageIcon className="h-5 w-5 text-primary" />{tr("Editor Visual")}</CardTitle><CardDescription>{tr("Crea posts y expórtalos en PNG. Fondo con IA desde Premium.")}</CardDescription></CardHeader>
                    </Card>
                    <Card className="cursor-pointer hover:shadow-lg hover:scale-[1.02] transition-all" onClick={() => goToPhase('workflows')}>
                      <CardHeader className="p-4"><CardTitle className="flex items-center gap-2 text-base"><Workflow className="h-5 w-5 text-primary" />{tr("Flujos de agentes")}<Badge variant="secondary" className="text-[10px]">Gold</Badge></CardTitle><CardDescription>{tr("Encadena agentes especializados")}</CardDescription></CardHeader>
                    </Card>
                    <Card className="cursor-pointer hover:shadow-lg hover:scale-[1.02] transition-all" onClick={() => goToPhase('marketplace')}>
                      <CardHeader className="p-4"><CardTitle className="flex items-center gap-2 text-base"><Store className="h-5 w-5 text-primary" />{tr("Plantillas")}</CardTitle><CardDescription>{tr("Marketplace de templates")}</CardDescription></CardHeader>
                    </Card>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  const goToPhase = (phase: string) => {
    if (['brand-kit', 'visual-editor', 'workflows', 'marketplace'].includes(phase)) {
      // Workflows run the Gold agents, so they follow the Agencia IA plan.
      if (phase === 'workflows' && !hasRequiredPlan('ai-agency')) {
        toast({ title: "Requiere plan Gold", description: "Los Workflows IA usan los agentes de la Agencia de Marketing IA.", variant: "destructive" });
        return;
      }
      setCurrentPhase(phase as Phase);
      return;
    }
    handlePhaseClick(phase);
  };

  // Visitors without a session get the public landing page.
  if (!isLoading && !user) return <LandingPage />;

  return (
    <div>
      <OnboardingTour />
      {currentPhase === 'menu' && user && (
        <div className="fixed top-0 left-0 right-0 z-40 bg-background/95 backdrop-blur-sm border-b px-4 py-2 flex items-center gap-2">
          <BrandLogo className="mr-auto" />
          <GlobalSearch onSelect={goToPhase} />
          <LanguageSwitcher />
          <span data-tour="notifications"><NotificationCenter /></span>
        </div>
      )}
      {currentPhase !== 'menu' && (
        <div className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b px-4 py-3 flex justify-between items-center gap-4">
          <Button variant="outline" size="sm" onClick={() => setCurrentPhase('menu')}>
            {tr("← Volver al Menú")}
          </Button>
          <div className="flex items-center gap-2">
            {user && <><GlobalSearch onSelect={goToPhase} /><NotificationCenter /></>}
            {!isPhaseCompleted(currentPhase) && user && !['brand-kit','visual-editor','workflows','marketplace'].includes(currentPhase) && (
              <Button size="sm" onClick={handleCompletePhase} className="bg-green-600 hover:bg-green-700">
                <CheckCircle2 className="mr-2 h-4 w-4" />
                {tr("Completado")}
              </Button>
            )}
          </div>
        </div>
      )}
      <div className={currentPhase !== 'menu' ? 'pt-16' : user ? 'pt-12' : ''}>
        {renderPhase()}
      </div>
    </div>
  );
};

export default Index;
