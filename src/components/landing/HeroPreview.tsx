import { useEffect, useState } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import { useI18n } from "@/i18n/I18nProvider";
import { PREVIEW_TABS, type PreviewTabId } from "./hero-preview-content";
import { AgentsPanel, CanvasPanel, ContentPanel } from "./HeroPreviewPanels";

const ROTATE_MS = 5000;

/** Vista previa del producto en la portada: tres pestañas que rotan solas hasta que el visitante interactúa. */
export const HeroPreview = () => {
  const { tr } = useI18n();
  const [tab, setTab] = useState<PreviewTabId>("canvas");
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setTab((current) => {
        const index = PREVIEW_TABS.findIndex((item) => item.id === current);
        return PREVIEW_TABS[(index + 1) % PREVIEW_TABS.length].id;
      });
    }, ROTATE_MS);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <Tabs.Root
      value={tab}
      onValueChange={(value) => {
        setTab(value as PreviewTabId);
        setPaused(true);
      }}
      onPointerDown={() => setPaused(true)}
      onFocusCapture={() => setPaused(true)}
      className="shadow-hard border-2 border-foreground bg-card"
    >
      <div className="flex items-center justify-between gap-3 border-b-2 border-foreground px-3 py-2">
        <Tabs.List aria-label={tr("Vista previa de la plataforma")} className="flex gap-1">
          {PREVIEW_TABS.map((item) => (
            <Tabs.Trigger
              key={item.id}
              value={item.id}
              className="px-2.5 py-1 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=active]:bg-foreground data-[state=active]:text-background"
            >
              {tr(item.label)}
            </Tabs.Trigger>
          ))}
        </Tabs.List>
        <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{tr("Ejemplo")}</span>
      </div>
      <div className="p-3 sm:min-h-[19rem] sm:p-4">
        <Tabs.Content value="canvas" className="focus-visible:outline-none">
          <CanvasPanel />
        </Tabs.Content>
        <Tabs.Content value="contenido" className="focus-visible:outline-none">
          <ContentPanel />
        </Tabs.Content>
        <Tabs.Content value="agentes" className="focus-visible:outline-none">
          <AgentsPanel />
        </Tabs.Content>
      </div>
      <p className="border-t px-4 py-2 font-mono text-[11px] text-muted-foreground">
        {tr("Negocio de ejemplo: cafetería de especialidad")}
      </p>
    </Tabs.Root>
  );
};
