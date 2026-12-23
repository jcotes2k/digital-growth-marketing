import { BarChart3 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export const EmptyMetrics = () => (
  <Card>
    <CardContent className="flex min-h-[280px] flex-col items-center justify-center gap-2 text-center">
      <BarChart3 className="h-12 w-12 text-muted-foreground/60" aria-hidden="true" />
      <p className="text-lg font-medium">Todavía no hay resultados cargados</p>
      <p className="max-w-md text-sm text-muted-foreground">
        Aquí solo se muestran datos reales. Añade los resultados de tus publicaciones a mano o súbelos en un archivo CSV exportado de tus redes.
      </p>
    </CardContent>
  </Card>
);
