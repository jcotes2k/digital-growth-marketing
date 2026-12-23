/** Real results the user records or imports for a published piece. */
export interface MetricInput {
  measured_at: string; // ISO date
  platform: string;
  title: string | null;
  views: number;
  reach: number;
  likes: number;
  comments: number;
  shares: number;
  clicks: number;
  investment: number;
  revenue: number;
}

export const MAX_IMPORT_ROWS = 2000;

/** Interactions (likes + comments + shares) per 100 views; falls back to reach when views are not recorded. */
export const engagementRate = (m: Pick<MetricInput, "likes" | "comments" | "shares" | "views" | "reach">): number => {
  const base = m.views > 0 ? m.views : m.reach;
  if (base <= 0) return 0;
  return Math.round(((m.likes + m.comments + m.shares) / base) * 10000) / 100;
};

/** Clicks per 100 views. */
export const clickRate = (m: Pick<MetricInput, "clicks" | "views" | "reach">): number => {
  const base = m.views > 0 ? m.views : m.reach;
  if (base <= 0) return 0;
  return Math.round((m.clicks / base) * 10000) / 100;
};

/** Return on investment in percent: (revenue − investment) / investment × 100. Null when nothing was invested. */
export const roi = (investment: number, revenue: number): number | null =>
  investment > 0 ? Math.round(((revenue - investment) / investment) * 10000) / 100 : null;

export const formatCompact = (n: number) =>
  new Intl.NumberFormat("es", { notation: "compact", maximumFractionDigits: 1 }).format(n);

export const formatMoney = (n: number) =>
  new Intl.NumberFormat("es", { style: "currency", currency: "USD", maximumFractionDigits: 2 }).format(n);

export const CSV_TEMPLATE =
  "fecha,plataforma,titulo,vistas,alcance,me_gusta,comentarios,compartidos,clics,inversion,ingresos\n" +
  "2026-12-01,Instagram,Lanzamiento de producto,5400,4200,320,45,60,110,50,300\n" +
  "2026-12-03,LinkedIn,Caso de éxito,1800,1500,95,12,20,64,0,0\n";

const HEADER_ALIASES: Record<keyof MetricInput, string[]> = {
  measured_at: ["fecha", "date", "dia", "day"],
  platform: ["plataforma", "platform", "red", "red_social", "canal"],
  title: ["titulo", "title", "publicacion", "post", "contenido"],
  views: ["vistas", "views", "impresiones", "impressions", "visualizaciones", "reproducciones"],
  reach: ["alcance", "reach"],
  likes: ["me_gusta", "likes", "megusta", "reacciones"],
  comments: ["comentarios", "comments"],
  shares: ["compartidos", "shares", "compartir"],
  clicks: ["clics", "clicks", "clic"],
  investment: ["inversion", "investment", "gasto", "costo", "coste", "spend"],
  revenue: ["ingresos", "revenue", "ventas", "retorno"],
};

const normalizeHeader = (h: string) =>
  h.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[\s-]+/g, "_");

/** Splits one CSV line, honouring quoted fields. */
const splitLine = (line: string, delimiter: string): string[] => {
  const out: string[] = [];
  let cur = "";
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (quoted) {
      if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++; }
      else if (ch === '"') quoted = false;
      else cur += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === delimiter) { out.push(cur); cur = ""; }
    else cur += ch;
  }
  out.push(cur);
  return out.map((v) => v.trim());
};

/** Reads "1.234", "1,234.50", "1.234,50", "$ 300" as numbers. Empty means 0; unreadable means NaN. */
export const parseNumber = (raw: string): number => {
  if (raw.trim() === "") return 0;
  if (!/\d/.test(raw) || /[a-záéíóúñ]/i.test(raw)) return NaN;
  let v = raw.replace(/[^\d.,-]/g, "");
  const lastDot = v.lastIndexOf(".");
  const lastComma = v.lastIndexOf(",");
  if (lastDot >= 0 && lastComma >= 0) {
    const decimal = lastDot > lastComma ? "." : ",";
    const thousands = decimal === "." ? "," : ".";
    v = v.split(thousands).join("").replace(decimal, ".");
  } else if (lastComma >= 0) {
    v = /^-?\d{1,3}(,\d{3})+$/.test(v) ? v.split(",").join("") : v.replace(",", ".");
  } else if (/^-?\d{1,3}(\.\d{3})+$/.test(v)) {
    v = v.split(".").join("");
  }
  const n = Number(v);
  return Number.isFinite(n) ? n : NaN;
};

/** Accepts 2026-12-01 and 01/12/2026 (day first). Returns an ISO string, or null when unreadable. */
export const parseDate = (raw: string): string | null => {
  const v = raw.trim();
  let y: number, m: number, d: number;
  const iso = v.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  const dmy = v.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})/);
  if (iso) [y, m, d] = [Number(iso[1]), Number(iso[2]), Number(iso[3])];
  else if (dmy) [y, m, d] = [Number(dmy[3]), Number(dmy[2]), Number(dmy[1])];
  else return null;
  const date = new Date(Date.UTC(y, m - 1, d, 12));
  if (date.getUTCFullYear() !== y || date.getUTCMonth() !== m - 1 || date.getUTCDate() !== d) return null;
  return date.toISOString();
};

export interface CsvParseResult {
  rows: MetricInput[];
  errors: string[];
}

const NUMERIC: (keyof MetricInput)[] = ["views", "reach", "likes", "comments", "shares", "clicks", "investment", "revenue"];

/** Turns the text of a CSV file into metric rows. Rows with problems are skipped and reported by line number. */
export const parseMetricsCsv = (text: string, now: Date = new Date()): CsvParseResult => {
  const lines = text.replace(/^\uFEFF/, "").split(/\r?\n/).filter((l) => l.trim() !== "");
  if (lines.length < 2) return { rows: [], errors: ["El archivo no tiene filas de datos."] };

  const delimiter = (lines[0].match(/;/g)?.length ?? 0) > (lines[0].match(/,/g)?.length ?? 0) ? ";" : ",";
  const headers = splitLine(lines[0], delimiter).map(normalizeHeader);
  const column = {} as Record<keyof MetricInput, number>;
  (Object.keys(HEADER_ALIASES) as (keyof MetricInput)[]).forEach((field) => {
    column[field] = headers.findIndex((h) => HEADER_ALIASES[field].includes(h));
  });
  if (column.platform < 0) return { rows: [], errors: ['Falta la columna "plataforma".'] };

  const rows: MetricInput[] = [];
  const errors: string[] = [];
  const dataLines = lines.slice(1);
  if (dataLines.length > MAX_IMPORT_ROWS) errors.push(`Solo se leen las primeras ${MAX_IMPORT_ROWS} filas.`);

  dataLines.slice(0, MAX_IMPORT_ROWS).forEach((line, i) => {
    const lineNo = i + 2;
    const cells = splitLine(line, delimiter);
    const cell = (field: keyof MetricInput) => (column[field] >= 0 ? cells[column[field]] ?? "" : "");

    const platform = cell("platform");
    if (!platform) { errors.push(`Fila ${lineNo}: falta la plataforma.`); return; }

    const rawDate = cell("measured_at");
    const measured_at = rawDate ? parseDate(rawDate) : now.toISOString();
    if (!measured_at) { errors.push(`Fila ${lineNo}: fecha no reconocida ("${rawDate}"). Usa AAAA-MM-DD.`); return; }

    const row: MetricInput = { measured_at, platform, title: cell("title") || null, views: 0, reach: 0, likes: 0, comments: 0, shares: 0, clicks: 0, investment: 0, revenue: 0 };
    for (const field of NUMERIC) {
      const n = parseNumber(cell(field));
      if (Number.isNaN(n) || n < 0) { errors.push(`Fila ${lineNo}: valor no válido en "${HEADER_ALIASES[field][0]}".`); return; }
      (row[field] as number) = field === "investment" || field === "revenue" ? n : Math.round(n);
    }
    rows.push(row);
  });

  return { rows, errors };
};
