import { Loader2 } from 'lucide-react';
import { usePerformanceData } from '@/hooks/use-performance-data';
import { AddMetricsDialog } from '@/components/metrics/AddMetricsDialog';
import { EmptyMetrics } from '@/components/metrics/EmptyMetrics';
import { MetricsOverview } from '@/components/metrics/MetricsOverview';
import { PerformanceCharts } from '@/components/metrics/PerformanceCharts';
import { PlatformTable } from '@/components/metrics/PlatformTable';

export default function RealtimeDashboard() {
  const data = usePerformanceData();

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Dashboard de Métricas</h1>
            <p className="text-muted-foreground">Tus resultados reales por red social. Se actualiza cada vez que cargas nuevos datos.</p>
          </div>
          <AddMetricsDialog data={data} />
        </div>

        {data.isLoading ? (
          <div className="flex min-h-[280px] items-center justify-center" role="status" aria-label="Cargando resultados">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : data.isError ? (
          <p className="text-sm text-destructive">No se pudieron cargar tus resultados. Recarga la página para intentarlo de nuevo.</p>
        ) : !data.hasData ? (
          <EmptyMetrics />
        ) : (
          <>
            <MetricsOverview data={data} />
            <PerformanceCharts data={data} />
            <PlatformTable data={data} />
          </>
        )}
      </div>
    </div>
  );
}
