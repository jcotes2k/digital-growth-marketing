import { usePageMeta } from "@/hooks/use-page-meta";
import { RegistrationForm } from "@/components/RegistrationForm";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function Register() {
  usePageMeta({
    title: "Crear cuenta gratis — AI Content Lab",
    description: "Crea tu cuenta gratis en AI Content Lab y empieza con las 6 etapas del Cerebro del Negocio: Business Canvas, Buyer Persona, Product Roadmap y estrategia de contenido con IA.",
    path: "/register",
  });
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2">Únete a Nosotros</h1>
          <p className="text-muted-foreground">
            Crea tu cuenta y comienza a gestionar tu estrategia de contenido
          </p>
          <div className="mt-4">
            <Button variant="ghost" asChild>
              <Link to="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Volver al inicio
              </Link>
            </Button>
          </div>
        </div>

        <div className="bg-card rounded-lg shadow-xl p-8">
          <RegistrationForm />
          
          <div className="mt-6 text-center text-sm">
            <span className="text-muted-foreground">¿Ya tienes una cuenta? </span>
            <Link to="/auth" className="text-primary hover:underline font-medium">
              Inicia sesión
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
