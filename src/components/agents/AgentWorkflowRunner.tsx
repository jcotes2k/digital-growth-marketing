import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Workflow, Play, Loader2, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { getFunctionErrorMessage } from "@/lib/function-errors";

interface Template {
  id: string;
  name: string;
  description: string;
  agents: { type: string; name: string; prompt: string }[];
}

const TEMPLATES: Template[] = [
  {
    id: "campaign",
    name: "Campaña Completa",
    description: "Estrategia → Copywriter → Diseñador → Calendario",
    agents: [
      { type: "strategist", name: "Estratega", prompt: "Crea una estrategia de campaña para: {INPUT}" },
      { type: "copywriter", name: "Copywriter", prompt: "Basándote en esta estrategia, escribe 5 posts: {PREV}" },
      { type: "designer", name: "Director Creativo", prompt: "Sugiere conceptos visuales para estos posts: {PREV}" },
      { type: "scheduler", name: "Planner", prompt: "Crea un calendario de publicación para esto: {PREV}" },
    ],
  },
  {
    id: "launch",
    name: "Lanzamiento de Producto",
    description: "Análisis → Mensaje → Email → Posts",
    agents: [
      { type: "analyst", name: "Analista", prompt: "Analiza el mercado y audiencia para: {INPUT}" },
      { type: "messaging", name: "Mensajes", prompt: "Define propuesta de valor y mensajes clave: {PREV}" },
      { type: "email", name: "Email Marketer", prompt: "Escribe secuencia de 3 emails de lanzamiento: {PREV}" },
      { type: "social", name: "Social Media", prompt: "Crea 7 posts para teaser/lanzamiento/post-lanzamiento: {PREV}" },
    ],
  },
  {
    id: "competitor",
    name: "Análisis Competencia",
    description: "Investigación → Comparativa → Oportunidades",
    agents: [
      { type: "researcher", name: "Investigador", prompt: "Investiga competidores en: {INPUT}" },
      { type: "comparator", name: "Comparador", prompt: "Compara fortalezas y debilidades: {PREV}" },
      { type: "strategist", name: "Estratega", prompt: "Identifica oportunidades y diferenciadores: {PREV}" },
    ],
  },
];

export const AgentWorkflowRunner = () => {
  const [selected, setSelected] = useState<Template | null>(null);
  const [input, setInput] = useState("");
  const [results, setResults] = useState<{ step: number; output: string }[]>([]);
  const [running, setRunning] = useState(false);
  const [currentStep, setCurrentStep] = useState(-1);

  const run = async () => {
    if (!selected || !input.trim()) return;
    setRunning(true); setResults([]); setCurrentStep(0);
    let prev = input;
    const out: { step: number; output: string }[] = [];
    try {
      for (let i = 0; i < selected.agents.length; i++) {
        setCurrentStep(i);
        const agent = selected.agents[i];
        const prompt = agent.prompt.replace("{INPUT}", input).replace("{PREV}", prev);
        const { data, error } = await supabase.functions.invoke("agent-chat", {
          body: { agentType: agent.type, message: prompt, history: [] },
        });
        if (error) throw error;
        const reply = data?.reply || data?.message || "Sin respuesta";
        prev = reply;
        out.push({ step: i, output: reply });
        setResults([...out]);
      }
      toast.success("Workflow completado");
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        await supabase.from("workflow_executions").insert({ user_id: user.id, status: "completed", results: out, completed_at: new Date().toISOString() });
      }
    } catch (e) {
      toast.error(await getFunctionErrorMessage(e, "Error en workflow: " + ((e as Error)?.message || "desconocido")));
    } finally {
      setRunning(false); setCurrentStep(-1);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><Workflow className="h-5 w-5 text-primary" /> Workflows Multi-Agente</CardTitle>
        <CardDescription>Encadena agentes IA: la salida de uno alimenta al siguiente</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid md:grid-cols-3 gap-2">
          {TEMPLATES.map(t => (
            <button key={t.id} onClick={() => setSelected(t)} className={`p-3 border rounded-lg text-left text-sm hover:border-primary transition ${selected?.id === t.id ? "border-primary bg-primary/5" : ""}`}>
              <div className="font-semibold">{t.name}</div>
              <div className="text-xs text-muted-foreground mt-1">{t.description}</div>
              <Badge variant="secondary" className="text-xs mt-2">{t.agents.length} agentes</Badge>
            </button>
          ))}
        </div>
        {selected && (
          <>
            <Textarea rows={3} placeholder={`Describe brevemente: ${selected.name.toLowerCase()}...`} value={input} onChange={e => setInput(e.target.value)} />
            <Button onClick={run} disabled={running || !input.trim()} className="w-full">
              {running ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Play className="h-4 w-4 mr-2" />}
              Ejecutar workflow
            </Button>
            <div className="space-y-2">
              {selected.agents.map((a, i) => (
                <div key={i} className={`p-3 border rounded-lg ${currentStep === i ? "border-primary bg-primary/5" : ""}`}>
                  <div className="flex items-center gap-2 text-sm font-medium">
                    {results[i] ? <CheckCircle2 className="h-4 w-4 text-green-500" /> : currentStep === i ? <Loader2 className="h-4 w-4 animate-spin text-primary" /> : <span className="w-4 h-4 rounded-full bg-muted text-xs flex items-center justify-center">{i + 1}</span>}
                    {a.name}
                  </div>
                  {results[i] && <div className="text-xs text-muted-foreground mt-2 whitespace-pre-wrap max-h-40 overflow-y-auto">{results[i].output}</div>}
                </div>
              ))}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default AgentWorkflowRunner;
