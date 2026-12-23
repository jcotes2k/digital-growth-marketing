import { useState } from 'react';
import { Download, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { usePerformanceData } from '@/hooks/use-performance-data';
import { AddMetricsDialog } from '@/components/metrics/AddMetricsDialog';
import { EmptyMetrics } from '@/components/metrics/EmptyMetrics';
import { MetricsOverview } from '@/components/metrics/MetricsOverview';
import { PlatformTable } from '@/components/metrics/PlatformTable';
import { RecentRecords } from '@/components/metrics/RecentRecords';
import { RoiCalculator } from '@/components/metrics/RoiCalculator';
import { downloadPerformanceReport } from '@/lib/performance-report-pdf';

export default function ReportsAndROIForm() {
  const data = usePerformanceData();
  const [isGenerating, setIsGenerating] = useState(false);

  const generateReport = async () => {
    setIsGenerating(true);
    try {
      await downloadPerformanceReport(data);
      toast.success('Reporte descargado');
    } catch {
      toast.error('No se pudo generar el reporte');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Reportes y Análisis ROI</h1>
            <p className="text-muted-foreground">Carga los resultados reales de tus publicaciones y mide el retorno de tu inversión</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <AddMetricsDialog data={data} />
            <Button variant="outline" onClick={generateReport} disabled={!data.hasData || isGenerating}>
              {isGenerating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Download className="mr-2 h-4 w-4" />}
              Descargar reporte PDF
            </Button>
          </div>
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
            <PlatformTable data={data} />
            <RecentRecords data={data} />
          </>
        )}

        <RoiCalculator investment={data.totals.investment} revenue={data.totals.revenue} />
      </div>
    </div>
  );
}
