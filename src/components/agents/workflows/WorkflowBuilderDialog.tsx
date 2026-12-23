import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AI_AGENTS, type AgentType } from "@/types/ai-agents";
import type { AgentWorkflows } from "@/hooks/use-agent-workflows";
import type { WorkflowStep } from "./templates";

const MAX_STEPS = 6;
const emptyStep = (): WorkflowStep => ({ agentId: "strategic-director", instruction: "" });

export const WorkflowBuilderDialog = ({ s }: { s: AgentWorkflows }) => {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [steps, setSteps] = useState<WorkflowStep[]>([emptyStep(), emptyStep()]);

  const update = (i: number, patch: Partial<WorkflowStep>) =>
    setSteps((prev) => prev.map((st, idx) => (idx === i ? { ...st, ...patch } : st)));

  const valid = name.trim().length > 0 && steps.length >= 2 && steps.every((st) => st.instruction.trim().length > 0);

  const save = async () => {
    await s.saveWorkflow.mutateAsync({ name, description, steps });
    setOpen(false);
    setName("");
    setDescription("");
    setSteps([emptyStep(), emptyStep()]);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm"><Plus className="mr-2 h-4 w-4" />Crear mi flujo</Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Nuevo flujo de agentes</DialogTitle>
          <DialogDescription>Elige qué agente trabaja en cada paso y qué debe entregar. Cada uno lee lo que hicieron los anteriores.</DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="wf-name">Nombre</Label>
            <Input id="wf-name" value={name} maxLength={80} onChange={(e) => setName(e.target.value)} placeholder="Ej. Campaña mensual" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="wf-desc">Descripción (opcional)</Label>
            <Input id="wf-desc" value={description} maxLength={160} onChange={(e) => setDescription(e.target.value)} />
          </div>
          {steps.map((step, i) => (
            <div key={i} className="space-y-2 rounded-lg border p-3">
              <div className="flex items-center justify-between gap-2">
                <Label>Paso {i + 1}</Label>
                {steps.length > 2 && (
                  <Button variant="ghost" size="icon" className="h-7 w-7" aria-label={`Quitar paso ${i + 1}`} onClick={() => setSteps((prev) => prev.filter((_, idx) => idx !== i))}>
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                )}
              </div>
              <Select value={step.agentId} onValueChange={(v) => update(i, { agentId: v as AgentType })}>
                <SelectTrigger aria-label={`Agente del paso ${i + 1}`}><SelectValue /></SelectTrigger>
                <SelectContent>
                  {AI_AGENTS.map((a) => <SelectItem key={a.id} value={a.id}>{a.name} — {a.title}</SelectItem>)}
                </SelectContent>
              </Select>
              <Textarea rows={2} maxLength={600} value={step.instruction} onChange={(e) => update(i, { instruction: e.target.value })} placeholder="¿Qué debe entregar este agente?" aria-label={`Tarea del paso ${i + 1}`} />
            </div>
          ))}
          {steps.length < MAX_STEPS && (
            <Button variant="ghost" size="sm" onClick={() => setSteps((prev) => [...prev, emptyStep()])}>
              <Plus className="mr-2 h-4 w-4" />Añadir paso
            </Button>
          )}
          <Button className="w-full" disabled={!valid || s.saveWorkflow.isPending} onClick={save}>Guardar flujo</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
