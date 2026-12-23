import { Card, CardContent } from "@/components/ui/card";
import { formatCompact, formatMoney } from "@/lib/metrics";
import type { PerformanceData } from "@/hooks/use-performance-data";

export const MetricsOverview = ({ data }: { data: PerformanceData }) => {
  const items = [
    { label: "Publicaciones", value: formatCompact(data.totals.posts) },
    { label: "Alcance", value: formatCompact(data.totals.reach) },
    { label: "Interacciones", value: formatCompact(data.interactions) },
    { label: "Interacción media", value: `${data.engagement}%` },
    { label: "Inversión", value: formatMoney(data.totals.investment) },
    { label: "Ingresos", value: formatMoney(data.totals.revenue) },
    { label: "Retorno (ROI)", value: data.roi === null ? "—" : `${data.roi}%` },
    { label: "Clics", value: formatCompact(data.totals.clicks) },
  ];
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {items.map((item) => (
        <Card key={item.label}>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">{item.label}</p>
            <p className="font-display text-2xl font-bold">{item.value}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
