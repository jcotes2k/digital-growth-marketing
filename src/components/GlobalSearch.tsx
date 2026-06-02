import { useEffect, useState } from "react";
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";

interface Tool { name: string; section: string; phase: string; }

const TOOLS: Tool[] = [
  { name: "Business Canvas", section: "Cerebro", phase: "phase-1" },
  { name: "Buyer Persona", section: "Cerebro", phase: "phase-2" },
  { name: "Product Roadmap", section: "Cerebro", phase: "phase-3" },
  { name: "Estrategia de Contenido", section: "Cerebro", phase: "phase-4" },
  { name: "Estrategia Inteligente", section: "Cerebro", phase: "phase-5" },
  { name: "Analytics", section: "Cerebro", phase: "phase-6" },
  { name: "Generador de Contenido PRO", section: "Contenido", phase: "phase-7" },
  { name: "Calendario Editorial", section: "Contenido", phase: "phase-8" },
  { name: "Análisis Competencia", section: "Contenido", phase: "phase-9" },
  { name: "Atomización", section: "Avanzado", phase: "phase-10" },
  { name: "Predictor Viral", section: "Avanzado", phase: "phase-11" },
  { name: "Evergreen Recycler", section: "Avanzado", phase: "phase-12" },
  { name: "Análisis Sentimiento", section: "Avanzado", phase: "phase-13" },
  { name: "Detector Fatiga", section: "Avanzado", phase: "phase-14" },
  { name: "Banco Imágenes IA", section: "Avanzado", phase: "phase-15" },
  { name: "Generador Hashtags", section: "Avanzado", phase: "phase-16" },
  { name: "Script Video", section: "Avanzado", phase: "phase-17" },
  { name: "Generador Podcast", section: "Avanzado", phase: "phase-18" },
  { name: "Agencia IA Gold", section: "Agencia", phase: "phase-agency" },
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
