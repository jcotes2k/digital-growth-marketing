import { useEffect, useState } from "react";
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";

interface Tool { name: string; section: string; phase: string; }

const TOOLS: Tool[] = [
  { name: "Business Canvas", section: "Cerebro", phase: "business-canvas" },
  { name: "Buyer Persona", section: "Cerebro", phase: "buyer-persona" },
  { name: "Product Roadmap", section: "Cerebro", phase: "product-roadmap" },
  { name: "Estrategia de Contenido", section: "Cerebro", phase: "content-strategy" },
  { name: "Estrategia Inteligente", section: "Cerebro", phase: "intelligent-content-strategy" },
  { name: "Analytics", section: "Cerebro", phase: "analytics-insights" },
  { name: "Generador de Contenido PRO", section: "Contenido", phase: "content-generator" },
  { name: "Calendario Editorial", section: "Contenido", phase: "editorial-calendar" },
  { name: "Análisis Competencia", section: "Contenido", phase: "competitor-analyzer" },
  { name: "Atomización", section: "Avanzado", phase: "content-atomizer-basic" },
  { name: "Predictor Viral", section: "Avanzado", phase: "virality-predictor" },
  { name: "Evergreen Recycler", section: "Avanzado", phase: "evergreen-recycler" },
  { name: "Análisis Sentimiento", section: "Avanzado", phase: "sentiment-analysis" },
  { name: "Detector Fatiga", section: "Avanzado", phase: "content-fatigue" },
  { name: "Banco Imágenes IA", section: "Avanzado", phase: "ai-image-bank" },
  { name: "Generador Hashtags", section: "Avanzado", phase: "hashtag-generator" },
  { name: "Script Video", section: "Avanzado", phase: "video-script-generator" },
  { name: "Generador Podcast", section: "Avanzado", phase: "podcast-generator" },
  { name: "Agencia IA Gold", section: "Agencia", phase: "ai-agency" },
  { name: "Brand Kit", section: "Configuración", phase: "brand-kit" },
];

interface Props { onSelect?: (phase: string) => void; }

export const GlobalSearch = ({ onSelect }: Props) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen(o => !o);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  return (
    <>
      <Button variant="outline" size="sm" onClick={() => setOpen(true)} className="gap-2 text-muted-foreground">
        <Search className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">Buscar herramienta...</span>
        <kbd className="hidden md:inline pointer-events-none ml-2 select-none rounded border bg-muted px-1.5 text-xs">⌘K</kbd>
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Buscar herramienta..." />
        <CommandList>
          <CommandEmpty>No se encontraron resultados.</CommandEmpty>
          {["Cerebro", "Contenido", "Avanzado", "Agencia", "Configuración"].map(section => (
            <CommandGroup key={section} heading={section}>
              {TOOLS.filter(t => t.section === section).map(t => (
                <CommandItem key={t.phase} onSelect={() => { onSelect?.(t.phase); setOpen(false); }}>
                  {t.name}
                </CommandItem>
              ))}
            </CommandGroup>
          ))}
        </CommandList>
      </CommandDialog>
    </>
  );
};
