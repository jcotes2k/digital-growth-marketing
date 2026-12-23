import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { engagementRate, formatCompact, formatMoney, roi } from "@/lib/metrics";
import type { PerformanceData } from "@/hooks/use-performance-data";

export const PlatformTable = ({ data }: { data: PerformanceData }) => (
  <Card>
    <CardHeader><CardTitle>Resultados por red social</CardTitle></CardHeader>
    <CardContent className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Red</TableHead>
            <TableHead className="text-right">Publicaciones</TableHead>
            <TableHead className="text-right">Alcance</TableHead>
            <TableHead className="text-right">Interacciones</TableHead>
            <TableHead className="text-right">Interacción</TableHead>
            <TableHead className="text-right">Inversión</TableHead>
            <TableHead className="text-right">Ingresos</TableHead>
            <TableHead className="text-right">ROI</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.platforms.map((p) => {
            const r = roi(p.investment, p.revenue);
            return (
              <TableRow key={p.platform}>
                <TableCell className="font-medium">{p.platform}</TableCell>
                <TableCell className="text-right">{p.posts}</TableCell>
                <TableCell className="text-right">{formatCompact(p.reach)}</TableCell>
                <TableCell className="text-right">{formatCompact(p.likes + p.comments + p.shares)}</TableCell>
                <TableCell className="text-right">{engagementRate(p)}%</TableCell>
                <TableCell className="text-right">{formatMoney(p.investment)}</TableCell>
                <TableCell className="text-right">{formatMoney(p.revenue)}</TableCell>
                <TableCell className="text-right">{r === null ? "—" : `${r}%`}</TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </CardContent>
  </Card>
);
