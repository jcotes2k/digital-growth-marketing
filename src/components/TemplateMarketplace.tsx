import { useEffect, useState } from "react";
import type { Json } from "@/integrations/supabase/types";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Store, Download, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface Template { id: string; type: string; name: string; description: string | null; category: string | null; data: Json; usage_count: number; }

const TYPES = [
  { id: "canvas", label: "Business Canvas" },
  { id: "persona", label: "Buyer Persona" },
  { id: "calendar", label: "Calendario" },
  { id: "content", label: "Contenido" },
];

export const TemplateMarketplace = () => {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("canvas");

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from("public_templates").select("*").eq("is_active", true).order("usage_count", { ascending: false });
      if (data) setTemplates(data as Template[]);
      setLoading(false);
    })();
  }, []);

  const applyTemplate = async (t: Template) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { toast.error("Inicia sesión"); return; }
    await supabase.from("public_templates").update({ usage_count: t.usage_count + 1 }).eq("id", t.id);
    toast.success(`Plantilla "${t.name}" aplicada. Revisa la sección correspondiente.`);
    // Persist as scenario/etc — generic save to user_progress
    await supabase.from("user_progress").upsert({ user_id: user.id, phase: `template-${t.type}-${t.id}`, completed: false, progress_data: t.data });
  };

  if (loading) return <div className="flex justify-center p-8"><Loader2 className="h-6 w-6 animate-spin" /></div>;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><Store className="h-5 w-5 text-primary" /> Marketplace de Plantillas</CardTitle>
        <CardDescription>Plantillas pre-construidas listas para usar y personalizar</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs value={tab} onValueChange={setTab}>
          <TabsList className="grid grid-cols-4">
            {TYPES.map(t => <TabsTrigger key={t.id} value={t.id}>{t.label}</TabsTrigger>)}
          </TabsList>
          {TYPES.map(t => (
            <TabsContent key={t.id} value={t.id} className="mt-4 space-y-2">
              {templates.filter(x => x.type === t.id).length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-6">No hay plantillas aún en esta categoría.</p>
              ) : templates.filter(x => x.type === t.id).map(tp => (
                <div key={tp.id} className="p-3 border rounded-lg flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="font-medium text-sm flex items-center gap-2">
                      {tp.name}
                      {tp.category && <Badge variant="secondary" className="text-xs">{tp.category}</Badge>}
                    </div>
                    {tp.description && <div className="text-xs text-muted-foreground">{tp.description}</div>}
                    <div className="text-xs text-muted-foreground mt-0.5">{tp.usage_count} usos</div>
                  </div>
                  <Button size="sm" onClick={() => applyTemplate(tp)}><Download className="h-3 w-3 mr-1" /> Usar</Button>
                </div>
              ))}
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  );
};
