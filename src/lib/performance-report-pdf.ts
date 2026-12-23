import { engagementRate, formatCompact, formatMoney, roi } from "@/lib/metrics";
import type { PlatformSummary } from "@/hooks/use-performance-data";

interface ReportInput {
  platforms: PlatformSummary[];
  totals: Omit<PlatformSummary, "platform">;
  engagement: number;
  roi: number | null;
}

/** Builds the results report from the user's own recorded data and downloads it. */
export async function downloadPerformanceReport({ platforms, totals, engagement, roi: totalRoi }: ReportInput) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF();
  let y = 20;
  const line = (text: string, size = 11, gap = 7) => {
    if (y > 280) { doc.addPage(); y = 20; }
    doc.setFontSize(size);
    doc.text(text, 20, y);
    y += gap;
  };

  line("Reporte de resultados de contenido", 20, 10);
  line(`AI Content Lab · Generado el ${new Date().toLocaleDateString("es")}`, 10, 12);

  line("Resumen", 15, 9);
  line(`Publicaciones registradas: ${totals.posts}`);
  line(`Alcance total: ${formatCompact(totals.reach)}`);
  line(`Interacciones: ${formatCompact(totals.likes + totals.comments + totals.shares)}`);
  line(`Interacción media: ${engagement}%`);
  line(`Clics: ${formatCompact(totals.clicks)}`, 11, 12);

  line("Retorno de la inversión", 15, 9);
  line(`Inversión: ${formatMoney(totals.investment)}`);
  line(`Ingresos: ${formatMoney(totals.revenue)}`);
  line(`ROI: ${totalRoi === null ? "sin inversión registrada" : `${totalRoi}%`}`, 11, 12);

  line("Resultados por red social", 15, 9);
  platforms.forEach((p) => {
    const r = roi(p.investment, p.revenue);
    line(`${p.platform}: ${p.posts} publicaciones · ${formatCompact(p.reach)} de alcance · ${engagementRate(p)}% de interacción · ROI ${r === null ? "—" : `${r}%`}`, 10);
  });

  y += 6;
  line("Datos cargados por el usuario en AI Content Lab; no provienen de una conexión directa con las redes.", 8);
  doc.save("reporte-resultados.pdf");
}
