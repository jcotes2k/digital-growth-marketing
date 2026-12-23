import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HowItWorks, UseCases } from "./LandingSections";
import { PricingSection } from "./PricingSection";
import { FaqSection } from "./FaqSection";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { ToolsTeaser } from "@/components/site/ToolsTeaser";
import heroVisual from "@/assets/brand/plan-premium.webp";
import { useI18n } from "@/i18n/I18nProvider";

const HIGHLIGHTS = [
  "Empieza gratis, sin tarjeta",
  "Prueba Gold de 7 días",
  "Todo en español",
];

const LandingPage = () => {
  const { tr } = useI18n();
  return (
  <div className="min-h-screen bg-background text-foreground">
    <SiteHeader />

    <main className="pt-16">
      <section className="theme-ink relative overflow-hidden border-b">
        <img
          src={heroVisual}
          alt=""
          width={960}
          height={540}
          className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-3/5 object-cover opacity-70 [mask-image:linear-gradient(to_right,transparent,black_45%)] lg:block"
        />
        <div className="bg-hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 md:py-24">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">
            {tr("Plataforma de Marketing de Contenido")}
          </p>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            {tr("De la idea de negocio al contenido publicado,")} <span className="text-gradient-brand">{tr("con IA.")}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">
            {tr("AI Content Lab te guía para definir tu modelo de negocio y tu cliente ideal, crear tu estrategia y generar publicaciones, imágenes, guiones y artículos para tus redes sociales.")}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link to="/register">
                {tr("Empezar gratis")} <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#planes">{tr("Ver herramientas y planes")}</a>
            </Button>
          </div>
          <ul className="mt-8 flex flex-col gap-2 text-sm text-muted-foreground sm:flex-row sm:gap-6">
            {HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Check className="h-4 w-4 text-primary" aria-hidden="true" />
                {tr(item)}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <HowItWorks />
      <ToolsTeaser />
      <PricingSection />
      <UseCases />
      <FaqSection />

      <section className="theme-ink bg-hero-glow border-t">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-14 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">{tr("Empieza hoy por tu Business Canvas.")}</h2>
            <p className="mt-2 text-muted-foreground">
              {tr("Las 6 primeras etapas son gratis y son la base de todo tu contenido.")}
            </p>
          </div>
          <Button asChild size="lg">
            <Link to="/register">{tr("Crear cuenta gratis")}</Link>
          </Button>
        </div>
      </section>
    </main>

    <SiteFooter />
  </div>
  );
};

export default LandingPage;
