import { PublicLayout } from "@/components/site/PublicLayout";
import { ToolCards } from "@/components/site/ToolsTeaser";
import { usePageMeta } from "@/hooks/use-page-meta";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function Tools() {
  usePageMeta({
    title: "Herramientas de marketing de contenido con IA — AI Content Lab",
    description:
      "Conoce las herramientas principales de AI Content Lab: Business Canvas, Buyer Persona, generador de contenido, calendario editorial y Agencia de Marketing IA.",
    path: "/herramientas",
  });

  return (
    <PublicLayout>
      <section className="mx-auto max-w-6xl px-4 py-14">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Herramientas de AI Content Lab</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Un recorrido que empieza por ordenar tu negocio y termina con el contenido listo. Estas son las
          herramientas principales y el plan en el que está cada una.
        </p>
        <div className="mt-10">
          <ToolCards />
        </div>
        <div className="mt-10">
          <Button asChild size="lg">
            <Link to="/register">Empezar gratis</Link>
          </Button>
        </div>
      </section>
    </PublicLayout>
  );
}
