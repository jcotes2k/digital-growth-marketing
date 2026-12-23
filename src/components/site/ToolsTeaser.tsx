import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { TOOL_PAGES } from "@/content/tools";
import { TOOL_ICONS } from "@/content/tool-icons";
import { useI18n } from "@/i18n/I18nProvider";

export const ToolCards = () => {
  const { tr } = useI18n();
  return (
  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {TOOL_PAGES.map((tool) => (
      <Link
        key={tool.slug}
        to={`/herramientas/${tool.slug}`}
        className="group rounded-lg border bg-card p-6 transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-glow"
      >
        <img
          src={TOOL_ICONS[tool.slug]}
          alt=""
          width={384}
          height={384}
          loading="lazy"
          className="mb-4 h-16 w-16 rounded-[22%]"
        />
        <p
          className={`text-xs font-semibold uppercase tracking-widest ${tool.plan === "Gold" ? "text-gold" : "text-muted-foreground"}`}
        >
          Plan {tr(tool.plan)}
        </p>
        <h3 className="mt-2 text-lg font-semibold">{tr(tool.name)}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{tr(tool.summary)}</p>
        <span className="mt-4 inline-flex items-center text-sm font-medium text-primary">
          {tr("Ver la herramienta")} <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </Link>
    ))}
  </div>
  );
};

export const ToolsTeaser = () => {
  const { tr } = useI18n();
  return (
  <section className="border-b">
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="text-3xl font-bold tracking-tight">{tr("Herramientas principales")}</h2>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        {tr("Conoce a fondo qué hace cada una y en qué plan está disponible.")}
      </p>
      <div className="mt-8">
        <ToolCards />
      </div>
    </div>
  </section>
  );
};
