import { Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCompact } from "@/lib/metrics";
import type { PerformanceData } from "@/hooks/use-performance-data";

export const RecentRecords = ({ data }: { data: PerformanceData }) => (
  <Card>
    <CardHeader>
      <CardTitle>Últimos registros</CardTitle>
      <CardDescription>Los 50 más recientes. Elimina los que hayas cargado por error.</CardDescription>
    </CardHeader>
    <CardContent className="space-y-2">
      {data.records.map((r) => (
        <div key={r.id} className="flex flex-wrap items-center gap-3 rounded-md border p-3 text-sm">
          <div className="min-w-0 flex-1">
            <p className="truncate font-medium">{r.title || "Sin título"}</p>
            <p className="text-xs text-muted-foreground">
              {r.platform} · {new Date(r.measured_at).toLocaleDateString("es", { timeZone: "UTC" })} · {formatCompact(r.reach || r.views)} de alcance · {formatCompact(r.likes + r.comments + r.shares)} interacciones
            </p>
          </div>
          {r.source === "csv" && <Badge variant="secondary">Importado</Badge>}
          <Button variant="ghost" size="icon" aria-label={`Eliminar registro ${r.title || r.platform}`} onClick={() => data.removeRecord.mutate(r.id)}>
            <Trash2 className="h-4 w-4 text-muted-foreground" />
          </Button>
        </div>
      ))}
    </CardContent>
  </Card>
);
