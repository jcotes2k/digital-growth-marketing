import { useRef, useState } from "react";
import { toPng } from "html-to-image";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Download, Image as ImageIcon, Loader2, Wand2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { getFunctionErrorMessage } from "@/lib/function-errors";

const FORMATS = {
  "ig-post": { w: 540, h: 540, label: "Instagram Post (1:1)" },
  "ig-story": { w: 405, h: 720, label: "Story (9:16)" },
  "fb-post": { w: 600, h: 315, label: "Facebook (1.91:1)" },
  "li-post": { w: 600, h: 315, label: "LinkedIn (1.91:1)" },
};

export const VisualPostEditor = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [format, setFormat] = useState<keyof typeof FORMATS>("ig-post");
  const [text, setText] = useState("Tu mensaje aquí");
  const [bgColor, setBgColor] = useState("#6366f1");
  const [textColor, setTextColor] = useState("#ffffff");
  const [fontSize, setFontSize] = useState([42]);
  const [bgImage, setBgImage] = useState<string>("");
  const [generating, setGenerating] = useState(false);

  const dims = FORMATS[format];

  const generateBg = async () => {
    setGenerating(true);
    try {
      const { data, error } = await supabase.functions.invoke("image-generator", { body: { prompt: `Fondo abstracto para post: ${text}`, style: "minimalista" } });
      if (error) throw error;
      if (data?.imageUrl) setBgImage(data.imageUrl);
    } catch (e) { toast.error(await getFunctionErrorMessage(e, "No se pudo generar la imagen")); }
    finally { setGenerating(false); }
  };

  const download = async () => {
    if (!ref.current) return;
    const url = await toPng(ref.current, { pixelRatio: 2 });
    const a = document.createElement("a"); a.href = url; a.download = `post-${format}.png`; a.click();
    toast.success("Imagen descargada");
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><ImageIcon className="h-5 w-5 text-primary" /> Editor Visual de Posts</CardTitle>
        <CardDescription>Crea posts visuales y expórtalos en PNG listos para publicar</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid lg:grid-cols-[1fr_320px] gap-4">
          <div className="flex justify-center items-start p-4 bg-muted/30 rounded-lg overflow-auto">
            <div
              ref={ref}
              style={{
                width: dims.w, height: dims.h,
                background: bgImage ? `url(${bgImage}) center/cover` : bgColor,
                color: textColor, fontSize: fontSize[0],
              }}
              className="flex items-center justify-center text-center p-8 font-bold leading-tight shadow-lg"
            >
              {text}
            </div>
          </div>
          <div className="space-y-3">
            <div>
              <Label>Formato</Label>
              <Select value={format} onValueChange={(v) => setFormat(v as keyof typeof FORMATS)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {Object.entries(FORMATS).map(([k, v]) => <SelectItem key={k} value={k}>{v.label}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div><Label>Texto</Label><Textarea rows={3} value={text} onChange={e => setText(e.target.value)} /></div>
            <div className="grid grid-cols-2 gap-2">
              <div><Label>Fondo</Label><Input type="color" value={bgColor} onChange={e => { setBgColor(e.target.value); setBgImage(""); }} className="h-10" /></div>
              <div><Label>Texto</Label><Input type="color" value={textColor} onChange={e => setTextColor(e.target.value)} className="h-10" /></div>
            </div>
            <div>
              <Label>Tamaño: {fontSize[0]}px</Label>
              <Slider value={fontSize} onValueChange={setFontSize} min={16} max={96} step={2} />
            </div>
            <Button variant="outline" className="w-full" onClick={generateBg} disabled={generating}>
              {generating ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Wand2 className="h-4 w-4 mr-2" />}
              Generar fondo IA
            </Button>
            <Button className="w-full" onClick={download}><Download className="h-4 w-4 mr-2" /> Descargar PNG</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default VisualPostEditor;
