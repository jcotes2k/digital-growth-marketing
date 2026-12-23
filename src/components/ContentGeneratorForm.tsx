import { Sparkles, History, BarChart3, LineChart } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ContentHistory } from '@/components/ContentHistory';
import { ABTestingDashboard } from '@/components/ABTestingDashboard';
import { TrendsAnalysis } from '@/components/TrendsAnalysis';
import { useContentGenerator } from '@/hooks/use-content-generator';
import { GeneratorInputCard } from '@/components/content-generator/GeneratorInputCard';
import { VariantResults } from '@/components/content-generator/VariantResults';
import { ScheduleDialog } from '@/components/content-generator/ScheduleDialog';

export const ContentGeneratorForm = () => {
  const g = useContentGenerator();
  const { activeTab, setActiveTab, historyRefreshTrigger, metricsForTrends, comparisonsForTrends, handleReuseContent, fetchMetricsForTrends } = g;

  return (
    <div className="container mx-auto px-4 py-4 max-w-7xl">
      <div className="text-center mb-4">
        <h1 className="text-2xl font-bold mb-2">Generador de Contenido Multi-Variante con IA</h1>
        <p className="text-sm text-muted-foreground">
          Genera variantes de contenido con diferentes estilos y gestiona tu historial
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full max-w-3xl mx-auto grid-cols-4 mb-6">
          <TabsTrigger value="generator">
            <Sparkles className="h-4 w-4 mr-2" />
            Generador
          </TabsTrigger>
          <TabsTrigger value="history">
            <History className="h-4 w-4 mr-2" />
            Historial
          </TabsTrigger>
          <TabsTrigger value="abtesting">
            <BarChart3 className="h-4 w-4 mr-2" />
            A/B Testing
          </TabsTrigger>
          <TabsTrigger 
            value="trends"
            onClick={() => {
              if (metricsForTrends.length === 0) {
                fetchMetricsForTrends();
              }
            }}
          >
            <LineChart className="h-4 w-4 mr-2" />
            Tendencias IA
          </TabsTrigger>
        </TabsList>

        <TabsContent value="generator" className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <GeneratorInputCard g={g} />

        <VariantResults g={g} />
      </div>
        </TabsContent>

        <TabsContent value="history">
          <ContentHistory onReuseContent={handleReuseContent} key={historyRefreshTrigger} />
        </TabsContent>

        <TabsContent value="abtesting">
          <ABTestingDashboard />
        </TabsContent>

        <TabsContent value="trends">
          <TrendsAnalysis 
            metrics={metricsForTrends} 
            comparisons={comparisonsForTrends}
          />
        </TabsContent>
      </Tabs>

      {/* Diálogo para programar en calendario */}
      <ScheduleDialog g={g} />

    </div>
  );
};