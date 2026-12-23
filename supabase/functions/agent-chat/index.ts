import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { requireUser } from '../_shared/auth.ts';
import { requirePlan } from '../_shared/plan-guard.ts';
import { loadBusinessContext, clip } from '../_shared/business-context.ts';
import { z } from 'npm:zod@3';

const BodySchema = z.object({
  agentType: z.string().min(1).max(60),
  systemPrompt: z.string().min(1).max(8000),
  messages: z.array(z.object({ role: z.enum(['user', 'assistant']), content: z.string().min(1).max(30000) })).min(1).max(80),
  // Outputs of the agents that already ran in the same workflow.
  workflowMemory: z.array(z.object({ agent: z.string().max(80), output: z.string().max(30000) })).max(10).optional(),
});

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
  const planBlock = await requirePlan(auth.userId, 'gold');
  if (planBlock) return planBlock;

  try {
    const parsed = BodySchema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return new Response(
        JSON.stringify({ error: 'Solicitud inválida', fields: parsed.error.flatten().fieldErrors }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }
    const { agentType, systemPrompt, workflowMemory } = parsed.data;
    const messages = parsed.data.messages.slice(-30);

    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    // The business context is read on the server for the signed-in user, never taken from the request.
    let contextMessage = '';
    const businessContext = await loadBusinessContext(auth.userId, agentType).catch((e) => {
      console.error('Business context error:', e);
      return '';
    });
    if (businessContext) {
      contextMessage += `

CONTEXTO DEL NEGOCIO DEL USUARIO (definido por él en la plataforma):
${businessContext}

Usa este contexto para personalizar tus respuestas. No le pidas datos que ya están aquí.`;
    }
    if (workflowMemory?.length) {
      contextMessage += `

TRABAJO PREVIO DEL EQUIPO EN ESTE FLUJO (memoria compartida):
${workflowMemory.map((m, i) => `### Paso ${i + 1} — ${m.agent}\n${clip(m.output, 3500)}`).join('\n\n')}

Construye sobre este trabajo sin repetirlo y mantén la coherencia con lo ya decidido.`;
    }

    const fullSystemPrompt = systemPrompt + contextMessage;

    console.log(`Agent ${agentType} - Processing message`);

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          { role: 'system', content: fullSystemPrompt },
          ...messages
        ],
        max_tokens: 2000,
        temperature: 0.7
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('AI Gateway error:', response.status, errorText);
      
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: 'Rate limit exceeded. Please try again later.' }),
          { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: 'Payment required. Please add credits to continue.' }),
          { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      throw new Error(`AI Gateway error: ${response.status}`);
    }

    const data = await response.json();
    const agentResponse = data.choices?.[0]?.message?.content || 'Lo siento, no pude generar una respuesta.';

    console.log(`Agent ${agentType} - Response generated successfully`);

    return new Response(
      JSON.stringify({ response: agentResponse }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Agent chat error:', error);
    return new Response(
      JSON.stringify({ error: (error as Error).message || 'Error processing request' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
