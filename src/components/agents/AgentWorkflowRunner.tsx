import { Workflow } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAgentWorkflows } from "@/hooks/use-agent-workflows";
import { WorkflowPicker } from "./workflows/WorkflowPicker";
import { WorkflowBuilderDialog } from "./workflows/WorkflowBuilderDialog";
import { WorkflowRun } from "./workflows/WorkflowRun";
import { WorkflowHistory } from "./workflows/WorkflowHistory";

export const AgentWorkflowRunner = () => {
  const s = useAgentWorkflows();

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <CardTitle className="flex items-center gap-2"><Workflow className="h-5 w-5 text-primary" /> Flujos de agentes</CardTitle>
            <CardDescription className="mt-1">
              Varios especialistas trabajan en cadena sobre el mismo objetivo. Todos conocen tu negocio (Business Canvas, Buyer Persona y Brand Kit) y leen lo que hicieron los anteriores.
            </CardDescription>
          </div>
          <WorkflowBuilderDialog s={s} />
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <WorkflowPicker s={s} />
        <WorkflowRun s={s} />
        <WorkflowHistory s={s} />
      </CardContent>
    </Card>
  );
};

export default AgentWorkflowRunner;
