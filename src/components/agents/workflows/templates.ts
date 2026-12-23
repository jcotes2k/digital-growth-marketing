import type { AgentType } from "@/types/ai-agents";

export interface WorkflowStep {
  agentId: AgentType;
  instruction: string;
}

export interface WorkflowDefinition {
  id: string;
  name: string;
  description: string;
  steps: WorkflowStep[];
  /** Built-in flows cannot be edited or deleted. */
  builtIn?: boolean;
}

export const WORKFLOW_TEMPLATES: WorkflowDefinition[] = [
  {
    id: "campaign",
    name: "Campaña completa",
    description: "Estrategia, textos, dirección visual y calendario de publicación.",
    builtIn: true,
    steps: [
      { agentId: "strategic-director", instruction: "Define la estrategia de la campaña: objetivo, público, mensaje central, canales y KPIs." },
      { agentId: "copywriter", instruction: "Escribe 5 publicaciones listas para usar que desarrollen el mensaje central de la estrategia." },
      { agentId: "creative-director", instruction: "Propón el concepto visual de cada publicación: formato, composición, colores y texto en imagen." },
      { agentId: "social-media-manager", instruction: "Arma el calendario de publicación: fecha, hora, red y objetivo de cada pieza." },
    ],
  },
  {
    id: "launch",
    name: "Lanzamiento de producto",
    description: "Mercado, propuesta de valor, publicaciones de lanzamiento y pauta.",
    builtIn: true,
    steps: [
      { agentId: "market-researcher", instruction: "Analiza el mercado y la audiencia del lanzamiento: segmentos, necesidades, competidores y oportunidad." },
      { agentId: "brand-strategist", instruction: "Define la propuesta de valor, el posicionamiento y 3 mensajes clave del lanzamiento." },
      { agentId: "marketing-content-manager", instruction: "Crea el plan de contenidos en 3 fases (expectativa, lanzamiento, seguimiento) con 7 piezas concretas." },
      { agentId: "paid-media-specialist", instruction: "Propón la pauta: públicos, anuncios por fase y reparto del presupuesto." },
    ],
  },
  {
    id: "competitor",
    name: "Análisis de la competencia",
    description: "Investigación, comparativa y plan de diferenciación.",
    builtIn: true,
    steps: [
      { agentId: "market-researcher", instruction: "Describe a los competidores más probables del negocio y cómo se comunican. Indica con claridad qué es una suposición." },
      { agentId: "data-analyst", instruction: "Compara fortalezas y debilidades en una tabla y señala los huecos del mercado." },
      { agentId: "strategic-director", instruction: "Convierte los hallazgos en 5 acciones de diferenciación priorizadas por impacto y esfuerzo." },
    ],
  },
  {
    id: "seo-content",
    name: "Contenido para buscadores",
    description: "Palabras clave, artículo y piezas para redes a partir del mismo tema.",
    builtIn: true,
    steps: [
      { agentId: "seo-manager", instruction: "Propón el tema, la intención de búsqueda, las palabras clave y la estructura de un artículo." },
      { agentId: "copywriter", instruction: "Escribe el artículo completo siguiendo la estructura y las palabras clave definidas." },
      { agentId: "social-media-manager", instruction: "Convierte el artículo en 4 publicaciones para redes que lleven tráfico hacia él." },
    ],
  },
];
