import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Palette, Save, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface BrandKitData {
  id?: string;
  name: string;
  colors: { primary: string; secondary: string; accent: string; neutral: string };
  fonts: { heading: string; body: string };
  voice_tone?: string;
  brand_values?: string;
  target_audience?: string;
  logo_url?: string;
}

const DEFAULT: BrandKitData = {
  name: "Mi Marca",
  colors: { primary: "#C8500A", secondary: "#8A6A12", accent: "#10b981", neutral: "#1f2937" },
  fonts: { heading: "Inter", body: "Inter" },
};

export const BrandKit = () => {
  const [kit, setKit] = useState<BrandKitData>(DEFAULT);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { setLoading(false); return; }
      const { data } = await supabase.from("brand_kits").select("*").eq("user_id", user.id).eq("is_active", true).maybeSingle();
      if (data) setKit({ ...data, colors: data.colors as unknown as BrandKitData['colors'], fonts: data.fonts as unknown as BrandKitData['fonts'] });
      setLoading(false);
    })();
  }, []);

  const save = async () => {
    setSaving(true);
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { toast.error("Inicia sesión"); setSaving(false); return; }
    const payload = { ...kit, user_id: user.id, is_active: true };
    const { error } = kit.id
      ? await supabase.from("brand_kits").update(payload).eq("id", kit.id)
      : await supabase.from("brand_kits").insert(payload).select().single().then(r => { if (r.data) setKit({ ...kit, id: r.data.id }); return r; });
    setSaving(false);
    if (error) toast.error("Error al guardar"); else toast.success("Brand Kit guardado");
  };

  if (loading) return <div className="flex justify-center p-8"><Loader2 className="h-6 w-6 animate-spin" /></div>;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><Palette className="h-5 w-5 text-primary" /> Brand Kit Centralizado</CardTitle>
        <CardDescription>Define tu identidad de marca una vez y reutilízala en toda la plataforma.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div><Label>Nombre de marca</Label><Input value={kit.name} onChange={e => setKit({ ...kit, name: e.target.value })} /></div>
          <div><Label>URL del logo</Label><Input placeholder="https://..." value={kit.logo_url || ""} onChange={e => setKit({ ...kit, logo_url: e.target.value })} /></div>
        </div>
        <div>
          <Label className="mb-2 block">Paleta de colores</Label>
          <div className="grid grid-cols-4 gap-2">
            {(["primary", "secondary", "accent", "neutral"] as const).map(k => (
              <div key={k} className="space-y-1">
                <div className="text-xs capitalize text-muted-foreground">{k}</div>
                <Input type="color" value={kit.colors[k]} onChange={e => setKit({ ...kit, colors: { ...kit.colors, [k]: e.target.value } })} className="h-10 cursor-pointer" />
              </div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div><Label>Fuente títulos</Label><Input value={kit.fonts.heading} onChange={e => setKit({ ...kit, fonts: { ...kit.fonts, heading: e.target.value } })} /></div>
          <div><Label>Fuente cuerpo</Label><Input value={kit.fonts.body} onChange={e => setKit({ ...kit, fonts: { ...kit.fonts, body: e.target.value } })} /></div>
        </div>
        <div><Label>Tono de voz</Label><Textarea rows={2} placeholder="Ej: cercano, profesional, juvenil..." value={kit.voice_tone || ""} onChange={e => setKit({ ...kit, voice_tone: e.target.value })} /></div>
        <div><Label>Valores de marca</Label><Textarea rows={2} value={kit.brand_values || ""} onChange={e => setKit({ ...kit, brand_values: e.target.value })} /></div>
        <div><Label>Audiencia objetivo</Label><Textarea rows={2} value={kit.target_audience || ""} onChange={e => setKit({ ...kit, target_audience: e.target.value })} /></div>
        <Button onClick={save} disabled={saving} className="w-full">
          {saving ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
          Guardar Brand Kit
        </Button>
      </CardContent>
    </Card>
  );
};

export default BrandKit;
