import { Brain, PenLine, Sparkles, Users, type LucideIcon } from "lucide-react";
import planFree from "@/assets/brand/plan-free.webp";
import planPro from "@/assets/brand/plan-pro.webp";
import planPremium from "@/assets/brand/plan-premium.webp";
import planGold from "@/assets/brand/plan-gold.webp";

export interface PlanInfo {
  id: "free" | "pro" | "premium" | "gold";
  name: string;
  price: string;
  section: string;
  summary: string;
  icon: LucideIcon;
  image: string;
  tools: string[];
  featured?: boolean;
}

// Prices mirror supabase/functions/_shared/plans.ts (the source of truth for charging).
export const PLANS: PlanInfo[] = [
  {
    id: "free",
    name: "Gratis",
    price: "$0",
    section: "Cerebro del Negocio",
    summary: "Las 6 etapas que ordenan tu negocio antes de crear contenido.",
    icon: Brain,
    image: planFree,
    tools: [
      "Business Canvas",
      "Buyer Persona",
      "Product Roadmap",
      "Estrategia de Contenido",
      "Estrategia Inteligente con IA",
      "Analytics & Insights",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    price: "$39",
    section: "Herramientas de Contenido",
    summary: "Produce y planifica publicaciones para cada red social.",
    icon: PenLine,
    image: planPro,
    tools: [
      "Generador de contenido con variantes",
      "Calendario editorial",
      "Análisis competitivo",
      "Atomización en 5 formatos",
      "Predictor de viralidad",
      "Contenido interactivo",
      "Reciclador evergreen",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    price: "$69",
    section: "Herramientas Avanzadas",
    summary: "Imágenes, video, artículos y análisis para escalar tu marca.",
    icon: Sparkles,
    image: planPremium,
    featured: true,
    tools: [
      "Imágenes e infografías con IA",
      "Hashtags y plantillas de posts",
      "Programación en calendario",
      "Guiones de video y podcast",
      "Artículos optimizados para SEO",
      "Analizadores SEO y AEO",
      "Atomización en 15 formatos",
      "Reportes, ROI y tendencias",
    ],
  },
  {
    id: "gold",
    name: "Gold",
    price: "$89",
    section: "Agencia de Marketing IA",
    summary: "Un equipo de agentes especializados que trabaja contigo.",
    icon: Users,
    image: planGold,
    tools: [
      "Agentes de estrategia y marca",
      "Agentes de contenido y SEO",
      "Agentes de comunidad y pauta",
      "Agentes de datos y creatividad",
      "Flujos de trabajo entre agentes",
    ],
  },
];

export const STEPS = [
  {
    title: "Ordena tu negocio",
    output: "Business Canvas · Buyer Persona · Product Roadmap",
    text: "Completa tu Business Canvas, define tu Buyer Persona y prioriza tu producto. La IA te ayuda en cada bloque.",
  },
  {
    title: "Crea tu estrategia",
    output: "Estrategia por plataforma",
    text: "Convierte esa base en una estrategia de contenido por plataforma, con pilares, tono y objetivos claros.",
  },
  {
    title: "Produce el contenido",
    output: "Publicaciones · Imágenes · Guiones · Calendario",
    text: "Genera publicaciones, imágenes, guiones y artículos alineados con tu marca y organízalos en el calendario.",
  },
  {
    title: "Mejora con cada ciclo",
    output: "Análisis · Reciclaje · Agentes",
    text: "Analiza tu contenido, recicla lo que mejor funciona y apóyate en los agentes para decidir el siguiente paso.",
  },
];

export const USE_CASES = [
  {
    title: "Emprendedores y negocios locales",
    text: "Pasa de publicar cuando hay tiempo a tener un plan mensual, sin contratar una agencia.",
  },
  {
    title: "Equipos de marketing",
    text: "Unifica estrategia, calendario, aprobación y producción en un mismo lugar.",
  },
  {
    title: "Agencias y freelancers",
    text: "Entrega estrategias y piezas más rápido, con el Brand Kit y las plantillas de cada cliente.",
  },
  {
    title: "Marcas personales",
    text: "Convierte una idea en posts, carruseles, guiones y artículos para todas tus redes.",
  },
];
