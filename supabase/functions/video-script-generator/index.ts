import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { requireUser } from '../_shared/auth.ts';
import { requirePlan } from '../_shared/plan-guard.ts';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  const auth = await requireUser(req);
  if (auth instanceof Response) return auth;
  const planBlock = await requirePlan(auth.userId, 'premium');
  if (planBlock) return planBlock;

  try {
    const { topic, platform, duration, tone, objective } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) throw new Error('LOVABLE_API_KEY not configured');

    const prompt = `Genera un guión de video profesional con estas especificaciones:
- Tema: ${topic}
- Plataforma: ${platform}
- Duración: ${duration} segundos
- Tono: ${tone}
- Objetivo: ${objective}

Responde en JSON con esta estructura exacta:
{
  "title": "título atractivo del video",
  "hook": "frase de enganche para los primeros 3 segundos",
  "script": "guión completo narrado",
  "scenes": [
    {"time": "0:00-0:03", "visual": "descripción visual", "audio": "lo que se dice", "text": "texto en pantalla"}
  ],
  "cta": "llamado a la acción final"
}`;

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${LOVABLE_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [{ role: 'user', content: prompt }],
      }),
    });

    if (!response.ok) {
      if (response.status === 429) return new Response(JSON.stringify({ error: 'Rate limit exceeded' }), { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
      if (response.status === 402) return new Response(JSON.stringify({ error: 'Payment required' }), { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
      throw new Error('AI gateway error');
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || '';
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    const result = jsonMatch ? JSON.parse(jsonMatch[0]) : { title: topic, hook: '', script: content, scenes: [], cta: '' };

    return new Response(JSON.stringify(result), { headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
  } catch (error) {
    console.error('Error:', error);
    return new Response(JSON.stringify({ error: (error as Error).message }), { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
  }
});
