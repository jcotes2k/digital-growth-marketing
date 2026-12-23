import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { TOOL_PAGES } from "@/content/tools";

export const ToolCards = () => (
  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {TOOL_PAGES.map((tool) => (
      <Link
        key={tool.slug}
        to={`/herramientas/${tool.slug}`}
        className="group rounded-lg border bg-card p-6 transition-colors hover:border-primary"
      >
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Plan {tool.plan}</p>
        <h3 className="mt-2 text-lg font-semibold">{tool.name}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{tool.summary}</p>
        <span className="mt-4 inline-flex items-center text-sm font-medium text-primary">
          Ver la herramienta <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </Link>
    ))}
  </div>
);

export const ToolsTeaser = () => (
  <section className="border-b">
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="text-3xl font-bold tracking-tight">Herramientas principales</h2>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        Conoce a fondo qué hace cada una y en qué plan está disponible.
      </p>
      <div className="mt-8">
        <ToolCards />
      </div>
    </div>
  </section>
);
