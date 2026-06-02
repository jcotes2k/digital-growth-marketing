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
          { popover: { title: "👋 Bienvenido a AI Content Lab", description: "Te guiaremos rápido por la plataforma de marketing de contenido más completa." } },
          { popover: { title: "🧠 Cerebro del Negocio", description: "Empieza aquí: Business Canvas, Buyer Persona y Roadmap de producto." } },
          { popover: { title: "✍️ Herramientas de Contenido", description: "Genera contenido optimizado para cada plataforma con IA." } },
          { popover: { title: "🚀 Herramientas Avanzadas", description: "Predictor viral, sentimiento, imágenes IA y mucho más." } },
          { popover: { title: "🤖 Agencia IA Gold", description: "17+ agentes especialistas trabajando para ti 24/7." } },
          { popover: { title: "🎨 Productividad y Extras", description: "Brand Kit, Editor Visual, Workflows y Marketplace de plantillas." } },
          { popover: { title: "🔍 Tip: Cmd+K", description: "Usa Cmd+K (o Ctrl+K) para buscar herramientas rápidamente." } },
          { popover: { title: "✅ ¡Listo!", description: "Crea tu primer Business Canvas para empezar." } },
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
