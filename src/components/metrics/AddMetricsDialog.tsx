import { useRef, useState } from "react";
import { Download, FileUp, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CSV_TEMPLATE, parseMetricsCsv, type CsvParseResult, type MetricInput } from "@/lib/metrics";
import type { PerformanceData } from "@/hooks/use-performance-data";

const FIELDS: { key: keyof MetricInput; label: string }[] = [
  { key: "views", label: "Vistas" },
  { key: "reach", label: "Alcance" },
  { key: "likes", label: "Me gusta" },
  { key: "comments", label: "Comentarios" },
  { key: "shares", label: "Compartidos" },
  { key: "clicks", label: "Clics" },
  { key: "investment", label: "Inversión (USD)" },
  { key: "revenue", label: "Ingresos (USD)" },
];

const today = () => new Date().toISOString().slice(0, 10);
const emptyForm = () => ({ date: today(), platform: "", title: "", views: "", reach: "", likes: "", comments: "", shares: "", clicks: "", investment: "", revenue: "" });

const downloadTemplate = () => {
  const url = URL.createObjectURL(new Blob(["\uFEFF" + CSV_TEMPLATE], { type: "text/csv;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = "plantilla-resultados.csv";
  a.click();
  URL.revokeObjectURL(url);
};

export const AddMetricsDialog = ({ data }: { data: PerformanceData }) => {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [parsed, setParsed] = useState<CsvParseResult | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const close = () => {
    setOpen(false);
    setForm(emptyForm());
    setParsed(null);
  };

  const saveManual = async (e: React.FormEvent) => {
    e.preventDefault();
    const n = (v: string) => Math.max(0, Number(v) || 0);
    const row: MetricInput = {
      measured_at: new Date(`${form.date}T12:00:00Z`).toISOString(),
      platform: form.platform.trim(),
      title: form.title.trim() || null,
      views: Math.round(n(form.views)), reach: Math.round(n(form.reach)), likes: Math.round(n(form.likes)),
      comments: Math.round(n(form.comments)), shares: Math.round(n(form.shares)), clicks: Math.round(n(form.clicks)),
      investment: n(form.investment), revenue: n(form.revenue),
    };
    await data.addRows.mutateAsync({ rows: [row], source: "manual" });
    close();
  };

  const onFile = async (file: File | undefined) => {
    if (!file) return;
    setParsed(parseMetricsCsv(await file.text()));
  };

  const importCsv = async () => {
    if (!parsed?.rows.length) return;
    await data.addRows.mutateAsync({ rows: parsed.rows, source: "csv" });
    close();
  };

  return (
    <Dialog open={open} onOpenChange={(o) => (o ? setOpen(true) : close())}>
      <DialogTrigger asChild>
        <Button><Plus className="mr-2 h-4 w-4" />Añadir resultados</Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Añadir resultados reales</DialogTitle>
          <DialogDescription>Copia los números que te muestran tus redes sociales, o sube un archivo con varios a la vez.</DialogDescription>
        </DialogHeader>
        <Tabs defaultValue="manual">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="manual">Una publicación</TabsTrigger>
            <TabsTrigger value="csv">Subir archivo CSV</TabsTrigger>
          </TabsList>

          <TabsContent value="manual">
            <form onSubmit={saveManual} className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                  <Label htmlFor="m-platform">Red social</Label>
                  <Input id="m-platform" required maxLength={40} value={form.platform} onChange={(e) => setForm({ ...form, platform: e.target.value })} placeholder="Instagram" />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="m-date">Fecha</Label>
                  <Input id="m-date" type="date" required max={today()} value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
                </div>
              </div>
              <div className="space-y-1">
                <Label htmlFor="m-title">Publicación (opcional)</Label>
                <Input id="m-title" maxLength={160} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Lanzamiento de producto" />
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {FIELDS.map(({ key, label }) => (
                  <div key={key} className="space-y-1">
                    <Label htmlFor={`m-${key}`}>{label}</Label>
                    <Input
                      id={`m-${key}`} type="number" min={0} step={key === "investment" || key === "revenue" ? "0.01" : "1"} inputMode="decimal"
                      value={form[key as keyof typeof form]} onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                    />
                  </div>
                ))}
              </div>
              <Button type="submit" className="w-full" disabled={data.addRows.isPending || !form.platform.trim()}>Guardar resultado</Button>
            </form>
          </TabsContent>

          <TabsContent value="csv" className="space-y-4">
            <p className="text-sm text-muted-foreground">
              El archivo necesita la columna <strong>plataforma</strong>; el resto son opcionales: fecha, titulo, vistas, alcance, me_gusta, comentarios, compartidos, clics, inversion, ingresos.
            </p>
            <div className="flex flex-wrap gap-2">
              <Button type="button" variant="outline" onClick={downloadTemplate}><Download className="mr-2 h-4 w-4" />Descargar plantilla</Button>
              <Button type="button" variant="outline" onClick={() => fileRef.current?.click()}><FileUp className="mr-2 h-4 w-4" />Elegir archivo</Button>
              <input ref={fileRef} type="file" accept=".csv,text/csv" className="sr-only" aria-label="Archivo CSV de resultados" onChange={(e) => { onFile(e.target.files?.[0]); e.target.value = ""; }} />
            </div>
            {parsed && (
              <div className="space-y-2 rounded-lg border p-3 text-sm">
                <p className="font-medium">{parsed.rows.length} filas listas para importar</p>
                {parsed.errors.length > 0 && (
                  <ul className="max-h-32 list-inside list-disc overflow-y-auto text-destructive">
                    {parsed.errors.slice(0, 20).map((err, i) => <li key={i}>{err}</li>)}
                    {parsed.errors.length > 20 && <li>…y {parsed.errors.length - 20} más</li>}
                  </ul>
                )}
              </div>
            )}
            <Button className="w-full" disabled={!parsed?.rows.length || data.addRows.isPending} onClick={importCsv}>
              Importar {parsed?.rows.length ? `${parsed.rows.length} filas` : ""}
            </Button>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};
