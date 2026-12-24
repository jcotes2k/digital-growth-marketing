import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/I18nProvider";
import { HeroPreview } from "./HeroPreview";

const HIGHLIGHTS = ["Empieza gratis, sin tarjeta", "Prueba Gold de 7 días", "Todo en español"];

export const Hero = () => {
  const { tr } = useI18n();
  return (
    <section className="theme-ink relative overflow-hidden border-b">
      <div
        className="bg-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_90%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-14 lg:grid-cols-12 lg:items-center lg:gap-10 lg:py-24">
        <div className="lg:col-span-6">
          <p className="font-mono text-xs uppercase tracking-widest text-gold">
            {tr("Plataforma de Marketing de Contenido")}
          </p>
          <h1 className="mt-5 text-[2.6rem] font-extrabold leading-[1.02] sm:text-6xl lg:text-[3.6rem]">
            {tr("De la idea de negocio al contenido publicado,")}{" "}
            <span className="inline-block -rotate-1 bg-primary px-2 text-primary-foreground">{tr("con IA.")}</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg text-muted-foreground">
            {tr("AI Content Lab te guía para definir tu modelo de negocio y tu cliente ideal, crear tu estrategia y generar publicaciones, imágenes, guiones y artículos para tus redes sociales.")}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link to="/register">
                {tr("Empezar gratis")} <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#planes">{tr("Ver herramientas y planes")}</a>
            </Button>
          </div>
          <ul className="mt-8 flex flex-col gap-1.5 border-l-2 border-primary pl-4 font-mono text-xs text-muted-foreground">
            {HIGHLIGHTS.map((item) => (
              <li key={item}>{tr(item)}</li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-6 lg:pl-4">
          <HeroPreview />
        </div>
      </div>
    </section>
  );
};
