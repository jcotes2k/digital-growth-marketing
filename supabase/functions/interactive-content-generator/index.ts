import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { requireUser } from '../_shared/auth.ts';
import { requirePlan } from '../_shared/plan-guard.ts';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: corsHeaders });

  const auth = await requireUser(req);
  if (auth instanceof Response) return auth;
  const planBlock = await requirePlan(auth.userId, 'pro');
  if (planBlock) return planBlock;

  try {
    const { type, topic, description, questionCount } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${LOVABLE_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          { role: 'system', content: 'Eres un experto en contenido interactivo. Genera quizzes, calculadoras o encuestas. Responde en JSON.' },
          { role: 'user', content: `Genera un ${type} sobre "${topic}". ${description ? 'Contexto: ' + description : ''}. ${type !== 'calculator' ? `Con ${questionCount} preguntas.` : ''} Responde con JSON: { "content": { "type": "${type}", "title": "título", "embedCode": "<iframe>...</iframe>", "previewHtml": "<div>preview HTML</div>", "questions": [{ "question": "pregunta", "options": ["op1", "op2", "op3", "op4"], "correctAnswer": 0 }] } }` }
        ]
      }),
    });

    const data = await response.json();
    const text = data.choices?.[0]?.message?.content || '{}';
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    const result = jsonMatch ? JSON.parse(jsonMatch[0]) : { content: {} };

    return new Response(JSON.stringify(result), { headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
  } catch (error) {
    console.error('Error:', error);
    return new Response(JSON.stringify({ error: (error as Error).message }), { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
  }
});
