import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  try {
    const { progress } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    const completed = (progress || []).filter((p: any) => p.completed).map((p: any) => p.phase);

    const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${LOVABLE_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: "Eres asesor de marketing de contenido. Recomiendas próximos pasos en una plataforma con fases: phase-1 Business Canvas, phase-2 Buyer Persona, phase-3 Roadmap, phase-4 Estrategia Contenido, phase-5 Estrategia Inteligente, phase-6 Analytics, phase-7 Generador Contenido, phase-8 Calendario, phase-9 Competidores. Responde solo JSON." },
          { role: "user", content: `Fases completadas: ${JSON.stringify(completed)}. Devuelve JSON: { "recommendations": [{ "title": "...", "reason": "...", "action": "Ir a...", "phase": "phase-X" }] } con 3 sugerencias.` },
        ],
      }),
    });

    if (res.status === 429) return new Response(JSON.stringify({ error: "Rate limit" }), { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    if (res.status === 402) return new Response(JSON.stringify({ error: "Credits" }), { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } });

    const data = await res.json();
    const txt = data.choices?.[0]?.message?.content || "{}";
    const m = txt.match(/\{[\s\S]*\}/);
    const out = m ? JSON.parse(m[0]) : { recommendations: [] };
    return new Response(JSON.stringify(out), { headers: { ...corsHeaders, "Content-Type": "application/json" } });
  } catch (e) {
    return new Response(JSON.stringify({ error: (e as Error).message, recommendations: [] }), { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } });
  }
});
