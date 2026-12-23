export interface ToolPage {
  slug: string;
  name: string;
  plan: "Gratis" | "Pro" | "Premium" | "Gold";
  title: string;
  description: string;
  summary: string;
  intro: string;
  whatYouDo: string[];
  whatYouGet: string[];
  limits?: string;
  faqs: { q: string; a: string }[];
  relatedPosts: string[];
}

// Cada texto describe solo lo que la herramienta hace hoy dentro de la plataforma.
export const TOOL_PAGES: ToolPage[] = [
  {
    slug: "business-canvas",
    name: "Business Canvas",
    plan: "Gratis",
    title: "Business Canvas con IA: ordena tu modelo de negocio",
    description:
      "Completa tu Business Canvas en 11 bloques con ayuda de la IA, plantillas por industria, análisis de viabilidad y exportación a PDF. Gratis en AI Content Lab.",
    summary: "Tu modelo de negocio en 11 bloques, con IA, plantillas y análisis de viabilidad.",
    intro:
      "El Business Canvas es la primera etapa de AI Content Lab. Resume tu negocio en una sola vista para que todo el contenido que generes después hable de tu propuesta real y no de una genérica.",
    whatYouDo: [
      "Completas 11 bloques en una cuadrícula: Problema, Solución, Propuesta de Valor, Ventaja Diferencial, Segmentos de Clientes, Indicadores Clave, Canales, Estructura de Costes, Sostenibilidad Financiera, Equipo e Impacto.",
      "Abres cada bloque en una ventana propia y lo editas sin perder de vista el resto.",
      "Pides a la IA que proponga el contenido de un bloque a partir del contexto de tu negocio.",
      "Partes de una plantilla por tipo de organización o de un lienzo en blanco.",
    ],
    whatYouGet: [
      "Un lienzo completo que puedes exportar a PDF.",
      "Un análisis de viabilidad con puntaje.",
      "Hasta 3 escenarios guardados para compararlos entre sí.",
      "La base que usan las demás herramientas: Buyer Persona, estrategia y generador de contenido.",
    ],
    faqs: [
      {
        q: "¿El Business Canvas es gratis?",
        a: "Sí. Forma parte del plan Gratis, junto con las otras cinco etapas del Cerebro del Negocio.",
      },
      {
        q: "¿Necesito saber de modelos de negocio para usarlo?",
        a: "No. Cada bloque explica qué debes responder y la IA puede proponerte un primer borrador que luego ajustas.",
      },
      {
        q: "¿Puedo tener varias versiones de mi modelo?",
        a: "Sí. Puedes guardar escenarios y comparar hasta tres para decidir cuál seguir.",
      },
    ],
    relatedPosts: ["business-model-canvas-como-llenarlo", "marketing-de-contenidos-guia-para-empezar"],
  },
  {
    slug: "buyer-persona",
    name: "Buyer Persona",
    plan: "Gratis",
    title: "Buyer Persona con IA: define a tu cliente ideal",
    description:
      "Crea uno o varios Buyer Persona con el asistente de IA de AI Content Lab y úsalos como base de tu estrategia y de tu contenido. Incluido en el plan Gratis.",
    summary: "Define a tu cliente ideal con un asistente de IA y úsalo en todo tu contenido.",
    intro:
      "El Buyer Persona es la segunda etapa. Describe a la persona a la que le hablas para que el tono, los temas y los formatos de tu contenido respondan a alguien concreto.",
    whatYouDo: [
      "Eliges cuántos perfiles necesitas y completas cada uno paso a paso.",
      "Usas el asistente de IA para proponer el perfil a partir de lo que ya definiste en tu Business Canvas.",
      "Revisas el resultado en una vista previa antes de darlo por terminado.",
      "Si ya tienes un perfil hecho, lo subes como documento para tenerlo junto al resto.",
    ],
    whatYouGet: [
      "Uno o varios perfiles de cliente guardados en tu cuenta.",
      "Contexto que usan la estrategia de contenido y el generador para escribir pensando en ese cliente.",
      "El paso completado que desbloquea el Product Roadmap.",
    ],
    faqs: [
      {
        q: "¿Cuántos Buyer Persona debo crear?",
        a: "Empieza por uno: el cliente que más te compra o el que más quieres atraer. Añade otro solo si le hablarías de forma distinta.",
      },
      {
        q: "¿La IA inventa a mi cliente?",
        a: "La IA propone un borrador con la información de tu negocio. Tú lo corriges con lo que sabes de tus clientes reales.",
      },
      {
        q: "¿Está incluido en el plan Gratis?",
        a: "Sí. Es la segunda etapa del Cerebro del Negocio y se completa después del Business Canvas.",
      },
    ],
    relatedPosts: ["buyer-persona-que-es-y-como-crearlo", "pilares-de-contenido"],
  },
  {
    slug: "generador-de-contenido",
    name: "Generador de contenido",
    plan: "Pro",
    title: "Generador de contenido con IA para redes sociales",
    description:
      "Genera de 3 a 5 variantes de cada publicación con distintos estilos, hashtags sugeridos y puntaje SEO, y envíalas a tu calendario. Disponible desde el plan Pro.",
    summary: "De 3 a 5 variantes por publicación, con hashtags, puntaje SEO e historial.",
    intro:
      "El generador de contenido convierte una idea en publicaciones listas para revisar. Usa tu Business Canvas, tu Buyer Persona y tu estrategia para que el texto suene a tu marca.",
    whatYouDo: [
      "Escribes el tema o la idea y eliges la plataforma.",
      "Recibes de 3 a 5 variantes con estilos distintos, su conteo de caracteres y hashtags sugeridos.",
      "Marcas favoritas, copias la que te sirve o vuelves a generar una variante concreta.",
      "Adaptas la variante elegida a otras plataformas y la programas en el calendario.",
    ],
    whatYouGet: [
      "Varias opciones para elegir en lugar de un único texto.",
      "Un puntaje SEO por variante.",
      "Un historial con el contenido que has generado.",
    ],
    limits:
      "El generador no publica en tus redes sociales: te entrega el texto y lo organiza en el calendario, y la publicación la haces tú.",
    faqs: [
      {
        q: "¿En qué plan está el generador de contenido?",
        a: "Desde el plan Pro, de 39 USD al mes. También puedes probarlo durante la prueba gratuita de 7 días.",
      },
      {
        q: "¿El contenido sale genérico?",
        a: "El generador usa lo que definiste en las etapas gratuitas: tu modelo de negocio, tu cliente ideal y tu estrategia. Cuanto más completas estén, más específico es el resultado.",
      },
      {
        q: "¿Publica automáticamente?",
        a: "No por ahora. Genera y organiza el contenido; tú lo publicas en cada red.",
      },
    ],
    relatedPosts: ["como-crear-contenido-para-redes-sociales", "prompts-para-marketing", "atomizacion-de-contenido"],
  },
  {
    slug: "calendario-editorial",
    name: "Calendario editorial",
    plan: "Pro",
    title: "Calendario editorial para organizar tu contenido",
    description:
      "Planifica tus publicaciones por fecha, plataforma y tipo de contenido en un calendario editorial conectado con el generador de contenido. Disponible desde el plan Pro.",
    summary: "Planifica cada publicación por fecha, plataforma y tipo de contenido.",
    intro:
      "El calendario editorial reúne en un solo lugar lo que vas a publicar y cuándo. Evita improvisar y deja ver de un vistazo si la semana está cubierta.",
    whatYouDo: [
      "Creas cada pieza con su título, contenido, tipo, plataforma, fecha y hora opcional.",
      "Añades etiquetas y notas para tu equipo o para ti.",
      "Abres cualquier pieza desde el calendario para ver su detalle o editarla.",
      "Envías al calendario las variantes que eliges en el generador de contenido.",
    ],
    whatYouGet: [
      "Una vista de calendario con todo tu contenido planificado.",
      "El texto de cada publicación guardado junto a su fecha.",
      "Orden para publicar con constancia.",
    ],
    limits:
      "El calendario organiza y programa tu contenido dentro de la plataforma, pero no lo publica en las redes sociales por ti.",
    faqs: [
      {
        q: "¿El calendario publica en mis redes?",
        a: "No por ahora. Te muestra qué toca publicar y cuándo, con el texto listo para copiar.",
      },
      {
        q: "¿En qué plan está?",
        a: "Desde el plan Pro, de 39 USD al mes.",
      },
      {
        q: "¿Puedo planificar varias redes a la vez?",
        a: "Sí. Cada pieza indica su plataforma, así que todas conviven en el mismo calendario.",
      },
    ],
    relatedPosts: ["calendario-de-contenidos-paso-a-paso", "contenido-evergreen"],
  },
  {
    slug: "agencia-ia",
    name: "Agencia de Marketing IA",
    plan: "Gold",
    title: "Agencia de Marketing IA: un equipo de agentes especializados",
    description:
      "Conversa con agentes de IA especializados en estrategia, contenido, SEO, comunidad, pauta, datos y creatividad, y encadénalos en flujos de trabajo. Plan Gold.",
    summary: "Agentes de IA especializados con los que conversas como si fueran tu agencia.",
    intro:
      "La Agencia de Marketing IA es la sección del plan Gold. Reúne agentes especializados, cada uno con su rol, a los que consultas por chat según lo que necesites resolver.",
    whatYouDo: [
      "Eliges al agente según la tarea: estrategia y marca, contenido y SEO, comunidad y pauta, o datos y creatividad.",
      "Conversas con él por chat y cambias de agente desde la barra del propio chat.",
      "Retomas las conversaciones anteriores, que quedan guardadas.",
      "Encadenas varios agentes en un flujo de trabajo para que cada uno haga un paso.",
    ],
    whatYouGet: [
      "Respuestas desde el punto de vista de un especialista, no de un asistente general.",
      "Flujos de varios pasos que puedes volver a ejecutar.",
      "Todo lo de los planes Gratis, Pro y Premium.",
    ],
    limits:
      "Los agentes te asesoran y redactan, pero no actúan fuera de la plataforma: no publican, no pautan ni leen tus métricas de otras herramientas.",
    faqs: [
      {
        q: "¿Qué diferencia hay con un chat de IA general?",
        a: "Cada agente tiene un rol y unas instrucciones propias de su especialidad, y puedes encadenarlos en flujos de trabajo.",
      },
      {
        q: "¿Cuánto cuesta?",
        a: "Está en el plan Gold, de 89 USD al mes. La prueba gratuita de 7 días da acceso a este plan.",
      },
      {
        q: "¿Los agentes ejecutan campañas por mí?",
        a: "No. Te entregan el plan, los textos y las recomendaciones; la ejecución en cada plataforma es tuya.",
      },
    ],
    relatedPosts: ["agentes-de-ia-para-marketing", "tendencias-marketing-de-contenidos-2027"],
  },
];

export const getToolPage = (slug?: string) => TOOL_PAGES.find((tool) => tool.slug === slug);
