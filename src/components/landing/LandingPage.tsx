import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HowItWorks, UseCases } from "./LandingSections";
import { PricingSection } from "./PricingSection";
import { FaqSection } from "./FaqSection";

const HIGHLIGHTS = [
  "Empieza gratis, sin tarjeta",
  "Prueba Gold de 7 días",
  "Todo en español",
];

const LandingPage = () => (
  <div className="min-h-screen bg-background text-foreground">
    <header className="fixed top-0 left-0 right-0 z-40 border-b bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <Link to="/" className="text-lg font-bold tracking-tight">
          AI Content Lab
        </Link>
        <nav aria-label="Secciones" className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
          <a href="#como-funciona" className="hover:text-foreground">Cómo funciona</a>
          <a href="#planes" className="hover:text-foreground">Herramientas y planes</a>
          <a href="#preguntas" className="hover:text-foreground">Preguntas</a>
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="sm">
            <Link to="/auth">Iniciar sesión</Link>
          </Button>
          <Button asChild size="sm">
            <Link to="/register">Crear cuenta</Link>
          </Button>
        </div>
      </div>
    </header>

    <main className="pt-16">
      <section className="border-b bg-gradient-to-b from-primary/10 to-background">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            Plataforma de Marketing de Contenido
          </p>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            De la idea de negocio al contenido publicado, con IA.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">
            AI Content Lab te guía para definir tu modelo de negocio y tu cliente ideal, crear tu
            estrategia y generar publicaciones, imágenes, guiones y artículos para tus redes sociales.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link to="/register">
                Empezar gratis <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#planes">Ver herramientas y planes</a>
            </Button>
          </div>
          <ul className="mt-8 flex flex-col gap-2 text-sm text-muted-foreground sm:flex-row sm:gap-6">
            {HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Check className="h-4 w-4 text-primary" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <HowItWorks />
      <PricingSection />
      <UseCases />
      <FaqSection />

      <section className="border-t bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-14 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">Empieza hoy por tu Business Canvas.</h2>
            <p className="mt-2 text-primary-foreground/80">
              Las 6 primeras etapas son gratis y son la base de todo tu contenido.
            </p>
          </div>
          <Button asChild size="lg" variant="secondary">
            <Link to="/register">Crear cuenta gratis</Link>
          </Button>
        </div>
      </section>
    </main>

    <footer className="border-t">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} AI Content Lab</p>
        <div className="flex gap-4">
          <Link to="/auth" className="hover:text-foreground">Iniciar sesión</Link>
          <Link to="/register" className="hover:text-foreground">Crear cuenta</Link>
        </div>
      </div>
    </footer>
  </div>
);

export default LandingPage;
