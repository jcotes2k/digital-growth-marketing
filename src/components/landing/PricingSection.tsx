import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { PLANS } from "./content";

export const PricingSection = () => (
  <section id="planes" className="scroll-mt-16 border-b">
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="text-3xl font-bold tracking-tight">Herramientas y planes</h2>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        Cuatro niveles que crecen contigo. Cada plan incluye todo lo del anterior y se paga mes a
        mes en USD.
      </p>
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {PLANS.map((plan) => (
          <article
            key={plan.id}
            className={cn(
              "flex flex-col rounded-lg border bg-card p-6",
              plan.featured && "border-2 border-primary shadow-lg",
            )}
          >
            <div className="flex items-center justify-between">
              <plan.icon className="h-6 w-6 text-primary" aria-hidden="true" />
              {plan.featured && <Badge>Más completo</Badge>}
            </div>
            <h3 className="mt-4 text-xl font-bold">Plan {plan.name}</h3>
            <p className="text-sm font-medium text-muted-foreground">{plan.section}</p>
            <p className="mt-4">
              <span className="text-4xl font-bold">{plan.price}</span>
              <span className="text-sm text-muted-foreground"> USD/mes</span>
            </p>
            <p className="mt-3 text-sm text-muted-foreground">{plan.summary}</p>
            <ul className="mt-5 flex-1 space-y-2 text-sm">
              {plan.tools.map((tool) => (
                <li key={tool} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{tool}</span>
                </li>
              ))}
            </ul>
            <Button asChild className="mt-6" variant={plan.featured ? "default" : "outline"}>
              <Link to="/register">{plan.id === "free" ? "Empezar gratis" : `Elegir ${plan.name}`}</Link>
            </Button>
          </article>
        ))}
      </div>
    </div>
  </section>
);
