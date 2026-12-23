import { createClient } from 'npm:@supabase/supabase-js@2';

const SECTION_LIMIT = 2500;
const MEMORY_LIMIT = 600;

const PHASE_LABEL: Record<string, string> = {
  'business-canvas': 'Business Canvas',
  'buyer-persona': 'Buyer Persona',
  'product-roadmap': 'Roadmap de producto',
  'content-strategy': 'Estrategia de contenido',
  'intelligent-content-strategy': 'Estrategia de contenido inteligente',
};

/** Drops empty strings, nulls and empty containers so the model only reads what the user filled in. */
export function compact(value: unknown): unknown {
  if (value === null || value === undefined) return undefined;
  if (typeof value === 'string') return value.trim() === '' ? undefined : value.trim();
  if (Array.isArray(value)) {
    const items = value.map(compact).filter((v) => v !== undefined);
    return items.length ? items : undefined;
  }
  if (typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      const c = compact(v);
      if (c !== undefined) out[k] = c;
    }
    return Object.keys(out).length ? out : undefined;
  }
  return value;
}

export function clip(text: string, limit: number): string {
  return text.length > limit ? `${text.slice(0, limit)}…` : text;
}

/** One titled block per source that has content; empty sources are left out. */
export function formatSections(sections: { title: string; data: unknown }[]): string {
  return sections
    .map(({ title, data }) => {
      const c = compact(data);
      if (c === undefined) return '';
      const body = typeof c === 'string' ? c : JSON.stringify(c);
      return `## ${title}\n${clip(body, SECTION_LIMIT)}`;
    })
    .filter(Boolean)
    .join('\n\n');
}

/**
 * What the user has already defined about their business (profile, foundations, brand kit)
 * plus the latest conclusions of the other agents, read on the server for the signed-in user.
 */
export async function loadBusinessContext(userId: string, currentAgent?: string): Promise<string> {
  const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);

  const [profile, progress, brand, conversations] = await Promise.all([
    admin.from('profiles').select('full_name, company_name, business_sector').eq('user_id', userId).maybeSingle(),
    admin.from('user_progress').select('phase, progress_data').eq('user_id', userId).in('phase', Object.keys(PHASE_LABEL)).not('progress_data', 'is', null),
    admin.from('brand_kits').select('name, voice_tone, brand_values, target_audience, colors').eq('user_id', userId).eq('is_active', true).order('updated_at', { ascending: false }).limit(1).maybeSingle(),
    admin.from('agent_conversations').select('agent_type, messages, updated_at').eq('user_id', userId).order('updated_at', { ascending: false }).limit(6),
  ]);

  const sections: { title: string; data: unknown }[] = [
    { title: 'Empresa', data: profile.data },
    ...(progress.data ?? []).map((row) => ({ title: PHASE_LABEL[row.phase] ?? row.phase, data: row.progress_data })),
    { title: 'Brand Kit', data: brand.data },
  ];

  const memory = (conversations.data ?? [])
    .filter((c) => c.agent_type !== currentAgent)
    .slice(0, 3)
    .map((c) => {
      const msgs = Array.isArray(c.messages) ? (c.messages as { role?: string; content?: string }[]) : [];
      const last = [...msgs].reverse().find((m) => m.role === 'assistant' && typeof m.content === 'string' && msgs.some((x) => x.role === 'user'));
      return last?.content ? { title: `Última conclusión del agente ${c.agent_type}`, data: clip(last.content, MEMORY_LIMIT) } : null;
    })
    .filter((s): s is { title: string; data: string } => s !== null);

  return formatSections([...sections, ...memory]);
}
