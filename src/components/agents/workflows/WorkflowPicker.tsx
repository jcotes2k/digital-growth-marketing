import { Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getAgentById } from "@/types/ai-agents";
import type { AgentWorkflows } from "@/hooks/use-agent-workflows";
import type { WorkflowDefinition } from "./templates";

const FlowCard = ({ flow, s }: { flow: WorkflowDefinition; s: AgentWorkflows }) => {
  const active = s.selected?.id === flow.id;
  return (
    <div className={`relative rounded-lg border p-3 text-sm transition hover:border-primary ${active ? "border-primary bg-primary/5" : ""}`}>
      <button type="button" onClick={() => s.select(flow)} className="block w-full text-left" aria-pressed={active}>
        <div className="pr-7 font-semibold">{flow.name}</div>
        {flow.description && <div className="mt-1 text-xs text-muted-foreground">{flow.description}</div>}
        <div className="mt-2 flex flex-wrap gap-1">
          {flow.steps.map((step, i) => (
            <Badge key={i} variant="secondary" className="text-[11px] font-normal">
              {i + 1}. {getAgentById(step.agentId)?.name ?? step.agentId}
            </Badge>
          ))}
        </div>
      </button>
      {!flow.builtIn && (
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-1 top-1 h-7 w-7"
          aria-label={`Eliminar flujo ${flow.name}`}
          onClick={() => s.deleteWorkflow.mutate(flow.id)}
        >
          <Trash2 className="h-3.5 w-3.5 text-muted-foreground" />
        </Button>
      )}
    </div>
  );
};

export const WorkflowPicker = ({ s }: { s: AgentWorkflows }) => (
  <div className="space-y-4">
    <div>
      <h3 className="mb-2 text-sm font-medium text-muted-foreground">Flujos listos</h3>
      <div className="grid gap-2 md:grid-cols-2">
        {s.templates.map((flow) => <FlowCard key={flow.id} flow={flow} s={s} />)}
      </div>
    </div>
    {s.custom.length > 0 && (
      <div>
        <h3 className="mb-2 text-sm font-medium text-muted-foreground">Mis flujos</h3>
        <div className="grid gap-2 md:grid-cols-2">
          {s.custom.map((flow) => <FlowCard key={flow.id} flow={flow} s={s} />)}
        </div>
      </div>
    )}
  </div>
);
