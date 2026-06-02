import { useEffect } from "react";
import { driver } from "driver.js";
import "driver.js/dist/driver.css";
import { supabase } from "@/integrations/supabase/client";

export const OnboardingTour = () => {
  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      const { data: profile } = await supabase.from("profiles").select("onboarding_completed").eq("user_id", user.id).maybeSingle();
      if (profile?.onboarding_completed) return;

      const d = driver({
        showProgress: true,
        nextBtnText: "Siguiente",
        prevBtnText: "Atrás",
        doneBtnText: "¡Empecemos!",
        steps: [
          { popover: { title: "👋 Bienvenido a AI Content Lab", description: "Te guiaremos en 30 segundos por la plataforma de marketing de contenido más completa." } },
          { element: "[data-tour='brain']", popover: { title: "🧠 Cerebro del Negocio", description: "Empieza aquí: define tu Business Canvas, Buyer Persona y Roadmap de producto." } },
          { element: "[data-tour='content']", popover: { title: "✍️ Herramientas de Contenido", description: "Genera contenido optimizado para cada plataforma con IA." } },
          { element: "[data-tour='advanced']", popover: { title: "🚀 Herramientas Avanzadas", description: "Predictor viral, análisis de sentimiento, generación de imágenes y más." } },
          { element: "[data-tour='agency']", popover: { title: "🤖 Agencia IA Gold", description: "Tu equipo de 17+ agentes especialistas trabajando para ti." } },
          { element: "[data-tour='notifications']", popover: { title: "🔔 Notificaciones", description: "Aquí verás alertas y novedades de la plataforma." } },
          { popover: { title: "✅ ¡Listo!", description: "Puedes activar este tour de nuevo desde tu perfil. ¡Crea tu primer Business Canvas!" } },
        ],
        onDestroyed: async () => {
          await supabase.from("profiles").update({ onboarding_completed: true }).eq("user_id", user.id);
        },
      });

      setTimeout(() => d.drive(), 800);
    })();
  }, []);

  return null;
};
