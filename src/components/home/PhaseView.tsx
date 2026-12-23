import { lazy, Suspense } from "react";
import { Loader2 } from "lucide-react";
import type { Phase } from "@/types/phase";

// Each tool is downloaded only when the user opens it.
const BuyerPersonaForm = lazy(() => import("@/components/BuyerPersonaForm").then((m) => ({ default: m.BuyerPersonaForm })));
const BusinessCanvasForm = lazy(() => import("@/components/BusinessCanvasForm").then((m) => ({ default: m.BusinessCanvasForm })));
const ProductRoadmapForm = lazy(() => import("@/components/ProductRoadmapForm").then((m) => ({ default: m.ProductRoadmapForm })));
const ContentStrategyForm = lazy(() => import("@/components/ContentStrategyForm").then((m) => ({ default: m.ContentStrategyForm })));
const IntelligentContentStrategyForm = lazy(() => import("@/components/IntelligentContentStrategyForm").then((m) => ({ default: m.IntelligentContentStrategyForm })));
const AnalyticsInsightsForm = lazy(() => import("@/components/AnalyticsInsightsForm").then((m) => ({ default: m.AnalyticsInsightsForm })));
const ContentGeneratorForm = lazy(() => import("@/components/ContentGeneratorForm").then((m) => ({ default: m.ContentGeneratorForm })));
const EditorialCalendarForm = lazy(() => import("@/components/EditorialCalendarForm").then((m) => ({ default: m.EditorialCalendarForm })));
const CompetitorAnalyzerForm = lazy(() => import("@/components/CompetitorAnalyzerForm").then((m) => ({ default: m.CompetitorAnalyzerForm })));
const AIImageBankForm = lazy(() => import("@/components/AIImageBankForm").then((m) => ({ default: m.AIImageBankForm })));
const HashtagGeneratorForm = lazy(() => import("@/components/HashtagGeneratorForm").then((m) => ({ default: m.HashtagGeneratorForm })));
const PostTemplateForm = lazy(() => import("@/components/PostTemplateForm").then((m) => ({ default: m.PostTemplateForm })));
const PostSchedulerForm = lazy(() => import("@/components/PostSchedulerForm"));
const RealtimeDashboard = lazy(() => import("@/components/RealtimeDashboard"));
const ApprovalSystemForm = lazy(() => import("@/components/ApprovalSystemForm"));
const TeamCollaborationForm = lazy(() => import("@/components/TeamCollaborationForm"));
const SentimentAnalysisForm = lazy(() => import("@/components/SentimentAnalysisForm").then((m) => ({ default: m.SentimentAnalysisForm })));
const ReportsAndROIForm = lazy(() => import("@/components/ReportsAndROIForm"));
const VideoScriptGenerator = lazy(() => import("@/components/VideoScriptGenerator").then((m) => ({ default: m.VideoScriptGenerator })));
const PodcastGenerator = lazy(() => import("@/components/PodcastGenerator").then((m) => ({ default: m.PodcastGenerator })));
const ArticleGenerator = lazy(() => import("@/components/ArticleGenerator").then((m) => ({ default: m.ArticleGenerator })));
const SEOAnalyzer = lazy(() => import("@/components/SEOAnalyzer").then((m) => ({ default: m.SEOAnalyzer })));
const AEOAnalyzer = lazy(() => import("@/components/AEOAnalyzer").then((m) => ({ default: m.AEOAnalyzer })));
const ContentAtomizer = lazy(() => import("@/components/ContentAtomizer"));
const ViralityPredictor = lazy(() => import("@/components/ViralityPredictor"));
const VoiceCloning = lazy(() => import("@/components/VoiceCloning"));
const ContentFatigueDetector = lazy(() => import("@/components/ContentFatigueDetector"));
const InteractiveContentGenerator = lazy(() => import("@/components/InteractiveContentGenerator"));
const EvergreenRecycler = lazy(() => import("@/components/EvergreenRecycler"));
const PreViralTrendsMonitor = lazy(() => import("@/components/PreViralTrendsMonitor"));
const RevenueAttribution = lazy(() => import("@/components/RevenueAttribution"));
const AgencyDashboard = lazy(() => import("@/components/agents/AgencyDashboard"));
const BrandKit = lazy(() => import("@/components/BrandKit"));
const VisualPostEditor = lazy(() => import("@/components/VisualPostEditor"));
const AgentWorkflowRunner = lazy(() => import("@/components/agents/AgentWorkflowRunner"));
const TemplateMarketplace = lazy(() => import("@/components/TemplateMarketplace").then((m) => ({ default: m.TemplateMarketplace })));

interface PhaseViewProps {
  phase: Phase;
  isAgencyUnlocked: boolean;
  selectedAgentId?: string;
  onBack: () => void;
}

const renderTool = ({ phase, isAgencyUnlocked, selectedAgentId, onBack }: PhaseViewProps) => {
  switch (phase) {
    case 'buyer-persona':
      return <BuyerPersonaForm />;
    case 'business-canvas':
      return <BusinessCanvasForm />;
    case 'product-roadmap':
      return <ProductRoadmapForm />;
    case 'content-strategy':
      return <ContentStrategyForm />;
    case 'intelligent-content-strategy':
      return <IntelligentContentStrategyForm />;
    case 'analytics-insights':
      return <AnalyticsInsightsForm />;
    case 'content-generator':
      return <ContentGeneratorForm />;
    case 'editorial-calendar':
      return <EditorialCalendarForm />;
    case 'competitor-analyzer':
      return <CompetitorAnalyzerForm />;
    case 'ai-image-bank':
      return <AIImageBankForm />;
    case 'hashtag-generator':
      return <HashtagGeneratorForm />;
    case 'post-templates':
      return <PostTemplateForm />;
    case 'post-scheduler':
      return <PostSchedulerForm />;
    case 'realtime-dashboard':
      return <RealtimeDashboard />;
    case 'approval-system':
      return <ApprovalSystemForm />;
    case 'team-collaboration':
      return <TeamCollaborationForm />;
    case 'sentiment-analysis':
      return <SentimentAnalysisForm />;
    case 'reports-roi':
      return <ReportsAndROIForm />;
    case 'video-script-generator':
      return <VideoScriptGenerator />;
    case 'podcast-generator':
      return <PodcastGenerator />;
    case 'article-generator':
      return <ArticleGenerator />;
    case 'seo-analyzer':
      return <SEOAnalyzer />;
    case 'aeo-analyzer':
      return <AEOAnalyzer />;
    case 'content-atomizer-basic':
      return <ContentAtomizer mode="basic" />;
    case 'content-atomizer-advanced':
      return <ContentAtomizer mode="advanced" />;
    case 'virality-predictor':
      return <ViralityPredictor />;
    case 'voice-cloning':
      return <VoiceCloning />;
    case 'content-fatigue':
      return <ContentFatigueDetector />;
    case 'interactive-content':
      return <InteractiveContentGenerator />;
    case 'evergreen-recycler':
      return <EvergreenRecycler />;
    case 'pre-viral-trends':
      return <PreViralTrendsMonitor />;
    case 'revenue-attribution':
      return <RevenueAttribution />;
    case 'ai-agency':
      return <AgencyDashboard isUnlocked={isAgencyUnlocked} initialAgentId={selectedAgentId} onBack={onBack} />;
    case 'brand-kit':
      return <div className="min-h-screen bg-background p-6"><div className="max-w-4xl mx-auto"><BrandKit /></div></div>;
    case 'visual-editor':
      return <div className="min-h-screen bg-background p-6"><div className="max-w-6xl mx-auto"><VisualPostEditor /></div></div>;
    case 'workflows':
      return <div className="min-h-screen bg-background p-6"><div className="max-w-5xl mx-auto"><AgentWorkflowRunner /></div></div>;
    case 'marketplace':
      return <div className="min-h-screen bg-background p-6"><div className="max-w-5xl mx-auto"><TemplateMarketplace /></div></div>;
    default:
      return null;
  }
};

export const PhaseView = (props: PhaseViewProps) => (
  <Suspense
    fallback={
      <div className="min-h-[60vh] flex items-center justify-center" role="status" aria-label="Cargando herramienta">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    }
  >
    {renderTool(props)}
  </Suspense>
);
