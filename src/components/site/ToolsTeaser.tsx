import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { TOOL_PAGES } from "@/content/tools";
import { TOOL_ICONS } from "@/content/tool-icons";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/utils";

/** La primera herramienta ocupa una tarjeta alta; el resto, tarjetas compactas a su lado. */
export const ToolCards = () => {
  const { tr } = useI18n();
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {TOOL_PAGES.map((tool, index) => {
        const featured = index === 0;
        return (
          <Link
            key={tool.slug}
            to={`/herramientas/${tool.slug}`}
            className={cn(
              "group flex flex-col border bg-card p-6 transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:border-foreground hover:shadow-hard",
              featured && "theme-ink border-ink sm:col-span-2 lg:col-span-1 lg:row-span-2 lg:p-8",
            )}
          >
            <div className="flex items-start justify-between gap-4">
              <img
                src={TOOL_ICONS[tool.slug]}
                alt=""
                width={384}
                height={384}
                loading="lazy"
                className={cn("rounded-[22%]", featured ? "h-20 w-20 lg:h-28 lg:w-28" : "h-12 w-12")}
              />
              <span
                className={cn(
                  "border px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider",
                  tool.plan === "Gold" ? "border-gold text-gold-strong" : "text-muted-foreground",
                )}
              >
                Plan {tr(tool.plan)}
              </span>
            </div>
            <h3 className={cn("mt-5 font-bold", featured ? "text-3xl lg:mt-auto lg:pt-10 lg:text-4xl" : "text-xl")}>
              {tr(tool.name)}
            </h3>
            <p className={cn("mt-2 text-muted-foreground", featured ? "text-base" : "text-sm")}>{tr(tool.summary)}</p>
            <span className="mt-5 inline-flex items-center text-sm font-semibold text-primary">
              {tr("Ver la herramienta")}{" "}
              <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </Link>
        );
      })}
    </div>
  );
};

export const ToolsTeaser = () => {
  const { tr } = useI18n();
  return (
    <section className="border-b">
      <div className="mx-auto max-w-6xl px-4 py-16 lg:py-24">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="text-4xl font-extrabold leading-none md:text-5xl">{tr("Herramientas principales")}</h2>
          <p className="max-w-sm text-muted-foreground md:text-right">
            {tr("Conoce a fondo qué hace cada una y en qué plan está disponible.")}
          </p>
        </div>
        <div className="mt-10">
          <ToolCards />
        </div>
      </div>
    </section>
  );
};
