import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { PLANS } from "./content";
import { useI18n } from "@/i18n/I18nProvider";

export const PricingSection = () => {
  const { tr } = useI18n();
  return (
  <section id="planes" className="scroll-mt-16 border-b">
    <div className="mx-auto max-w-6xl px-4 py-16 lg:py-24">
      <h2 className="text-4xl font-extrabold leading-none md:text-5xl">{tr("Herramientas y planes")}</h2>
      <p className="mt-5 max-w-2xl text-muted-foreground">
        {tr("Cuatro niveles que crecen contigo. Cada plan incluye todo lo del anterior y se paga mes a mes en USD.")}
      </p>
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {PLANS.map((plan) => (
          <article
            key={plan.id}
            className={cn(
              "flex flex-col overflow-hidden border bg-card",
              plan.featured && "border-2 border-primary shadow-hard",
              plan.id === "gold" && "border-2 border-gold",
            )}
          >
            <div className="relative">
              <img
                src={plan.image}
                alt=""
                width={960}
                height={540}
                loading="lazy"
                className="aspect-video w-full object-cover"
              />
              {plan.featured && <Badge className="absolute right-3 top-3">{tr("Más completo")}</Badge>}
              {plan.id === "gold" && (
                <Badge className="absolute right-3 top-3 border-transparent bg-gold text-gold-foreground hover:bg-gold">
                  {tr("Exclusivo")}
                </Badge>
              )}
            </div>
            <div className="flex flex-1 flex-col p-6">
            <plan.icon className={cn("h-6 w-6", plan.id === "gold" ? "text-gold" : "text-primary")} aria-hidden="true" />
            <h3 className="mt-4 text-xl font-bold">Plan {tr(plan.name)}</h3>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{tr(plan.section)}</p>
            <p className="mt-4">
              <span className="font-mono text-4xl font-bold tracking-tight">{plan.price}</span>
              <span className="font-mono text-xs text-muted-foreground"> {tr("USD/mes")}</span>
            </p>
            <p className="mt-3 text-sm text-muted-foreground">{tr(plan.summary)}</p>
            <ul className="mt-5 flex-1 space-y-2 text-sm">
              {plan.tools.map((tool) => (
                <li key={tool} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{tr(tool)}</span>
                </li>
              ))}
            </ul>
            <Button asChild className="mt-6" variant={plan.featured ? "default" : "outline"}>
              <Link to="/register">{plan.id === "free" ? tr("Empezar gratis") : `${tr("Elegir")} ${plan.name}`}</Link>
            </Button>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
  );
};
