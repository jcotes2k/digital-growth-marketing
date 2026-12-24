// Contenido de ejemplo de la vista previa de la portada: un negocio ficticio, sin cifras de resultados.
export const PREVIEW_TABS = [
  { id: "canvas", label: "Canvas" },
  { id: "contenido", label: "Contenido" },
  { id: "agentes", label: "Agentes" },
] as const;

export type PreviewTabId = (typeof PREVIEW_TABS)[number]["id"];

export const CANVAS_BLOCKS = [
  { title: "Problema", text: "Los clientes no distinguen un café de especialidad de uno comercial." },
  { title: "Solución", text: "Catas guiadas y suscripción mensual de grano recién tostado.", ai: true },
  { title: "Propuesta de Valor", text: "Café con origen trazable, tostado la misma semana." },
  { title: "Segmentos de Clientes", text: "Profesionales de 25 a 40 años que trabajan desde casa." },
  { title: "Canales", text: "Instagram, tienda en línea y ferias locales." },
  { title: "Ventaja Diferencial", text: "Relación directa con tres fincas productoras." },
];

export const POST_SAMPLE = {
  platforms: ["Instagram", "LinkedIn", "TikTok"],
  text: "¿Tu café sabe igual todos los días? Probablemente lleva meses tostado. Te contamos cómo reconocer un grano fresco en 3 señales.",
  hashtags: "#cafedeespecialidad #tuestefresco #baristaencasa",
};

export const AGENT_STEPS = [
  { name: "Estratega de marca", task: "Define el ángulo de la campaña", state: "Listo" },
  { name: "Marketing Content Manager", task: "Escribe las publicaciones de la semana", state: "Trabajando" },
  { name: "Especialista SEO", task: "Optimiza el artículo del blog", state: "En espera" },
] as const;
