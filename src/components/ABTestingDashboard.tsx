import { Card, CardContent } from '@/components/ui/card';
import { TrendingUp } from 'lucide-react';
import { useABTesting } from '@/hooks/use-ab-testing';
import { AddMetricDialog } from '@/components/ab-testing/AddMetricDialog';
import { MetricsSummary } from '@/components/ab-testing/MetricsSummary';
import { PerformanceCharts } from '@/components/ab-testing/PerformanceCharts';
import { StyleComparison } from '@/components/ab-testing/StyleComparison';
import { TestingInsights } from '@/components/ab-testing/TestingInsights';

export const ABTestingDashboard = () => {
  const s = useABTesting();
  const {
    metrics,
    isLoading,
  } = s;

  if (isLoading) {
    return (
      <Card>
        <CardContent className="min-h-[400px] flex items-center justify-center">
          <p>Cargando dashboard...</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">Dashboard A/B Testing</h2>
          <p className="text-muted-foreground mt-1">
            Compara el rendimiento de tus variantes de contenido
          </p>
        </div>
        <AddMetricDialog s={s} />
      </div>

      {metrics.length === 0 ? (
        <Card>
          <CardContent className="min-h-[400px] flex items-center justify-center">
            <div className="text-center text-muted-foreground">
              <TrendingUp className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p className="text-lg">No hay métricas registradas</p>
              <p className="text-sm mt-2">Agrega métricas de rendimiento para ver comparaciones</p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <>
          {/* Resumen de métricas */}
          <MetricsSummary s={s} />

          {/* Comparación de estilos */}
          <StyleComparison s={s} />

          {/* Gráficos */}
          <PerformanceCharts s={s} />

          {/* Insights y recomendaciones */}
          <TestingInsights s={s} />
        </>
      )}
    </div>
  );
};
