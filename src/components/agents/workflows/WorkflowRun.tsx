import { CheckCircle2, Copy, Download, Loader2, Play } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Markdown } from "@/components/site/Markdown";
import { getAgentById } from "@/types/ai-agents";
import type { AgentWorkflows, StepResult } from "@/hooks/use-agent-workflows";

const toMarkdown = (title: string, input: string, steps: StepResult[]) =>
  `# ${title}\n\n**Objetivo:** ${input}\n\n` + steps.map((st, i) => `## ${i + 1}. ${st.agent}\n\n${st.output}`).join("\n\n");

const ResultActions = ({ title, input, steps }: { title: string; input: string; steps: StepResult[] }) => {
  const text = toMarkdown(title, input, steps);
  const download = () => {
    const url = URL.createObjectURL(new Blob([text], { type: "text/markdown;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "flujo-de-agentes.md";
    a.click();
    URL.revokeObjectURL(url);
  };
  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="outline" size="sm" onClick={() => navigator.clipboard.writeText(text).then(() => toast.success("Resultado copiado"))}>
        <Copy className="mr-2 h-4 w-4" />Copiar todo
      </Button>
      <Button variant="outline" size="sm" onClick={download}><Download className="mr-2 h-4 w-4" />Descargar</Button>
    </div>
  );
};

export const WorkflowRun = ({ s }: { s: AgentWorkflows }) => {
  const { selected, results, running, currentStep } = s;

  // A past run opened from the history: results without a selected flow.
  if (!selected) {
    if (results.length === 0) return null;
    return (
      <div className="space-y-3">
        <ResultActions title="Flujo de agentes" input={s.input} steps={results} />
        {results.map((r, i) => (
          <div key={i} className="rounded-lg border p-4">
            <div className="mb-2 text-sm font-semibold">{i + 1}. {r.agent}</div>
            <Markdown>{r.output}</Markdown>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Textarea rows={3} maxLength={2000} placeholder="Describe el objetivo: producto, público y lo que quieres lograr" value={s.input} onChange={(e) => s.setInput(e.target.value)} aria-label="Objetivo del flujo" />
      <Button onClick={s.run} disabled={running || !s.input.trim()} className="w-full">
        {running ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Play className="mr-2 h-4 w-4" />}
        {running ? `Trabajando en el paso ${currentStep + 1} de ${selected.steps.length}` : "Ejecutar flujo"}
      </Button>
      <div className="space-y-2">
        {selected.steps.map((step, i) => {
          const agent = getAgentById(step.agentId);
          const result = results[i];
          return (
            <div key={i} className={`rounded-lg border p-4 ${currentStep === i ? "border-primary bg-primary/5" : ""}`}>
              <div className="flex items-center gap-2 text-sm font-medium">
                {result ? <CheckCircle2 className="h-4 w-4 text-primary" /> : currentStep === i ? <Loader2 className="h-4 w-4 animate-spin text-primary" /> : <span className="flex h-5 w-5 items-center justify-center rounded-full bg-muted text-xs">{i + 1}</span>}
                {agent?.name ?? step.agentId}
                <span className="font-normal text-muted-foreground">{agent?.title}</span>
              </div>
              {result ? <div className="mt-3"><Markdown>{result.output}</Markdown></div> : <p className="mt-1 text-xs text-muted-foreground">{step.instruction}</p>}
            </div>
          );
        })}
      </div>
      {results.length > 0 && !running && <ResultActions title={selected.name} input={s.input} steps={results} />}
    </div>
  );
};
