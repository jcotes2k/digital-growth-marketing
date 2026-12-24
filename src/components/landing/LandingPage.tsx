import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Hero } from "./Hero";
import { HowItWorks, UseCases } from "./LandingSections";
import { PricingSection } from "./PricingSection";
import { FaqSection } from "./FaqSection";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { ToolsTeaser } from "@/components/site/ToolsTeaser";
import { useI18n } from "@/i18n/I18nProvider";

const LandingPage = () => {
  const { tr } = useI18n();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <main className="pt-16">
        <Hero />
        <HowItWorks />
        <ToolsTeaser />
        <PricingSection />
        <UseCases />
        <FaqSection />

        <section className="theme-ink relative overflow-hidden border-t">
          <div
            className="bg-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_left,black,transparent_70%)]"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-6xl px-4 py-16 lg:py-24">
            <h2 className="max-w-3xl text-4xl font-extrabold leading-none md:text-6xl">
              {tr("Empieza hoy por tu Business Canvas.")}
            </h2>
            <div className="mt-8 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              <Button asChild size="lg">
                <Link to="/register">
                  {tr("Crear cuenta gratis")} <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <p className="max-w-sm text-muted-foreground">
                {tr("Las 6 primeras etapas son gratis y son la base de todo tu contenido.")}
              </p>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
};

export default LandingPage;
