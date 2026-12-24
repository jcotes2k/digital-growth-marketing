import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n/I18nProvider";
import { AGENT_STEPS, CANVAS_BLOCKS, POST_SAMPLE } from "./hero-preview-content";

export const CanvasPanel = () => {
  const { tr } = useI18n();
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
      {CANVAS_BLOCKS.map((block) => (
        <div key={block.title} className={cn("border bg-background p-3", block.ai && "border-primary")}>
          <p className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            {tr(block.title)}
            {block.ai && <span className="bg-primary px-1 text-primary-foreground">{tr("IA")}</span>}
          </p>
          <p className="mt-2 text-xs leading-snug">{tr(block.text)}</p>
        </div>
      ))}
    </div>
  );
};

export const ContentPanel = () => {
  const { tr } = useI18n();
  return (
    <div>
      <ul className="flex flex-wrap gap-2 font-mono text-xs">
        {POST_SAMPLE.platforms.map((platform, index) => (
          <li
            key={platform}
            className={cn("border px-2 py-1", index === 0 ? "border-primary text-primary" : "text-muted-foreground")}
          >
            {platform}
          </li>
        ))}
      </ul>
      <div className="mt-3 border bg-background p-4">
        <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{tr("Variante 1 de 3")}</p>
        <p className="mt-3 font-display text-lg font-semibold leading-snug">{tr(POST_SAMPLE.text)}</p>
        <p className="mt-4 font-mono text-xs text-gold">{POST_SAMPLE.hashtags}</p>
      </div>
    </div>
  );
};

const STATE_STYLE: Record<(typeof AGENT_STEPS)[number]["state"], string> = {
  Listo: "border-gold text-gold",
  Trabajando: "border-primary bg-primary text-primary-foreground",
  "En espera": "text-muted-foreground",
};

export const AgentsPanel = () => {
  const { tr } = useI18n();
  return (
    <div>
      <ol className="space-y-2">
        {AGENT_STEPS.map((step, index) => (
          <li key={step.name} className="flex items-center gap-3 border bg-background p-3">
            <span className="font-mono text-sm text-muted-foreground" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold">{tr(step.name)}</p>
              <p className="text-xs text-muted-foreground">{tr(step.task)}</p>
            </div>
            <span className={cn("shrink-0 border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider", STATE_STYLE[step.state])}>
              {tr(step.state)}
            </span>
          </li>
        ))}
      </ol>
      <p className="mt-3 font-mono text-xs text-muted-foreground">{tr("Cada agente recibe lo que hizo el anterior.")}</p>
    </div>
  );
};
