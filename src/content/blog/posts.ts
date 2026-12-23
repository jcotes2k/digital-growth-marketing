export interface BlogPostMeta {
  slug: string;
  title: string;
  description: string;
  category: "Estrategia" | "IA y buscadores" | "Redes sociales" | "Producción";
  minutes: number;
  /** Fecha de publicación, AAAA-MM-DD. */
  date: string;
  /** Herramienta relacionada (slug de /herramientas). */
  tool?: string;
}

const DATE = "2026-12-23";

export const BLOG_POSTS: BlogPostMeta[] = [
  { slug: "tendencias-marketing-de-contenidos-2027", title: "Tendencias de marketing de contenidos para 2027", description: "Siete cambios que conviene tener en cuenta al planificar tu contenido de 2027: respuestas de IA, agentes, video corto, marca personal y más.", category: "Estrategia", minutes: 4, date: DATE, tool: "agencia-ia" },
  { slug: "aeo-answer-engine-optimization", title: "AEO: qué es y cómo aparecer en las respuestas de la IA", description: "Qué es el AEO (Answer Engine Optimization), en qué se diferencia del SEO y qué puedes hacer para que los asistentes de IA usen tu contenido.", category: "IA y buscadores", minutes: 4, date: DATE },
  { slug: "geo-optimizacion-para-motores-generativos", title: "GEO: cómo optimizar tu contenido para buscadores con IA", description: "Qué es el GEO (Generative Engine Optimization) y una lista práctica para que tu marca sea citada por los buscadores generativos.", category: "IA y buscadores", minutes: 4, date: DATE },
  { slug: "agentes-de-ia-para-marketing", title: "Agentes de IA para marketing: qué son y cómo usarlos", description: "Qué es un agente de IA, en qué se diferencia de un chat general y cinco formas de usarlo en tu marketing de contenidos.", category: "IA y buscadores", minutes: 4, date: DATE, tool: "agencia-ia" },
  { slug: "prompts-para-marketing", title: "Prompts para marketing: cómo pedirle contenido a la IA", description: "Una estructura sencilla para escribir prompts de marketing que suenen a tu marca, con ejemplos listos para adaptar.", category: "IA y buscadores", minutes: 4, date: DATE, tool: "generador-de-contenido" },
  { slug: "buyer-persona-que-es-y-como-crearlo", title: "Buyer persona: qué es y cómo crearlo paso a paso", description: "Qué es un buyer persona, qué preguntas debe responder y cómo crear el tuyo en cinco pasos con datos reales de tus clientes.", category: "Estrategia", minutes: 4, date: DATE, tool: "buyer-persona" },
  { slug: "business-model-canvas-como-llenarlo", title: "Business Model Canvas: cómo llenarlo bloque por bloque", description: "Guía práctica para llenar tu Business Model Canvas: en qué orden hacerlo, qué escribir en cada bloque y los errores más comunes.", category: "Estrategia", minutes: 5, date: DATE, tool: "business-canvas" },
  { slug: "marketing-de-contenidos-guia-para-empezar", title: "Marketing de contenidos: guía para empezar desde cero", description: "Qué es el marketing de contenidos, para qué sirve y los seis pasos para ponerlo en marcha en un negocio pequeño.", category: "Estrategia", minutes: 5, date: DATE, tool: "business-canvas" },
  { slug: "pilares-de-contenido", title: "Pilares de contenido: qué son y cómo definir los tuyos", description: "Cómo elegir de tres a cinco pilares de contenido para tu marca y convertirlos en ideas de publicaciones para todo el mes.", category: "Estrategia", minutes: 4, date: DATE, tool: "buyer-persona" },
  { slug: "embudo-de-contenidos", title: "Embudo de contenidos: qué publicar en cada etapa", description: "Cómo repartir tu contenido entre atraer, convencer y vender, con ejemplos de formatos para cada etapa del embudo.", category: "Estrategia", minutes: 4, date: DATE },
  { slug: "calendario-de-contenidos-paso-a-paso", title: "Calendario de contenidos: cómo crearlo paso a paso", description: "Cómo armar un calendario de contenidos realista: frecuencia, pilares, formatos y un método para llenarlo en una tarde.", category: "Producción", minutes: 4, date: DATE, tool: "calendario-editorial" },
  { slug: "contenido-evergreen", title: "Contenido evergreen: qué es y cómo reciclarlo", description: "Qué es el contenido evergreen, cómo reconocerlo entre lo que ya publicaste y cómo volver a usarlo sin repetirte.", category: "Producción", minutes: 4, date: DATE, tool: "calendario-editorial" },
  { slug: "atomizacion-de-contenido", title: "Atomización de contenido: de una idea a muchas piezas", description: "Cómo convertir un contenido largo en publicaciones, carruseles, videos cortos y correos sin empezar de cero cada vez.", category: "Producción", minutes: 4, date: DATE, tool: "generador-de-contenido" },
  { slug: "como-crear-contenido-para-redes-sociales", title: "Cómo crear contenido para redes sociales con método", description: "Un proceso de cinco pasos para crear contenido para redes sociales con constancia, aunque no tengas equipo de marketing.", category: "Redes sociales", minutes: 4, date: DATE, tool: "generador-de-contenido" },
  { slug: "ideas-de-contenido-para-instagram", title: "30 ideas de contenido para Instagram para cualquier negocio", description: "Treinta ideas de publicaciones para Instagram ordenadas por objetivo: darte a conocer, generar confianza y vender.", category: "Redes sociales", minutes: 4, date: DATE },
  { slug: "hashtags-para-instagram", title: "Hashtags para Instagram: cómo elegirlos bien", description: "Cómo elegir hashtags para Instagram que describan tu contenido y lleguen a quien te interesa, con un método en tres capas.", category: "Redes sociales", minutes: 3, date: DATE },
  { slug: "guion-para-reels-y-videos-cortos", title: "Guion para Reels y videos cortos: estructura y ejemplos", description: "La estructura de cuatro partes para escribir el guion de un Reel, TikTok o Short, con plantillas para adaptar a tu negocio.", category: "Redes sociales", minutes: 4, date: DATE },
  { slug: "storytelling-para-marcas", title: "Storytelling para marcas: cómo contar tu historia", description: "Qué es el storytelling, la estructura básica de una buena historia y cuatro historias que toda marca puede contar.", category: "Redes sociales", minutes: 4, date: DATE },
  { slug: "marca-personal-con-contenido", title: "Marca personal: cómo construirla con contenido", description: "Cómo construir tu marca personal con contenido: posicionamiento, temas, formatos y una rutina semanal sostenible.", category: "Redes sociales", minutes: 4, date: DATE },
  { slug: "analisis-de-la-competencia-en-contenido", title: "Análisis de la competencia: cómo estudiar su contenido", description: "Cómo hacer un análisis de la competencia enfocado en contenido: a quién mirar, qué anotar y cómo convertirlo en decisiones.", category: "Estrategia", minutes: 4, date: DATE },
];

/** Portada del artículo: versión ligera para la página y versión grande para compartir. */
export const postCover = (slug: string) => ({ src: `/blog/${slug}.webp`, share: `/blog/${slug}.jpg` });

export const getPostMeta = (slug?: string) => BLOG_POSTS.find((post) => post.slug === slug);

const bodies = import.meta.glob("./posts/*.md", { query: "?raw", import: "default" }) as Record<
  string,
  () => Promise<string>
>;

export const loadPostBody = async (slug: string): Promise<string> => {
  const load = bodies[`./posts/${slug}.md`];
  if (!load) throw new Error(`No existe el artículo ${slug}`);
  return load();
};
