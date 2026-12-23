import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import type { Json } from "@/integrations/supabase/types";
import { getAgentById } from "@/types/ai-agents";
import { getFunctionErrorMessage } from "@/lib/function-errors";
import { WORKFLOW_TEMPLATES, type WorkflowDefinition, type WorkflowStep } from "@/components/agents/workflows/templates";

export interface StepResult {
  agentId: string;
  agent: string;
  output: string;
}

export interface WorkflowRunRecord {
  id: string;
  name: string;
  input: string;
  status: string;
  startedAt: string;
  steps: StepResult[];
}

const isStep = (s: unknown): s is WorkflowStep =>
  !!s && typeof s === "object" && typeof (s as WorkflowStep).agentId === "string" && typeof (s as WorkflowStep).instruction === "string";

/** Builds the message one agent receives: the user's goal plus its own task. */
export const buildStepMessage = (input: string, step: WorkflowStep, index: number, total: number) =>
  `OBJETIVO DEL USUARIO:\n${input.trim()}\n\nTU TAREA (paso ${index + 1} de ${total}):\n${step.instruction.trim()}`;

export function useAgentWorkflows() {
  const queryClient = useQueryClient();
  const [selected, setSelected] = useState<WorkflowDefinition | null>(null);
  const [input, setInput] = useState("");
  const [results, setResults] = useState<StepResult[]>([]);
  const [running, setRunning] = useState(false);
  const [currentStep, setCurrentStep] = useState(-1);

  const custom = useQuery({
    queryKey: ["agent-workflows"],
    queryFn: async (): Promise<WorkflowDefinition[]> => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return [];
      const { data, error } = await supabase
        .from("agent_workflows")
        .select("id, name, description, steps")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return (data ?? []).map((w) => ({
        id: w.id,
        name: w.name,
        description: w.description ?? "",
        steps: Array.isArray(w.steps) ? (w.steps as unknown[]).filter(isStep) : [],
      }));
    },
  });

  const history = useQuery({
    queryKey: ["workflow-executions"],
    queryFn: async (): Promise<WorkflowRunRecord[]> => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return [];
      const { data, error } = await supabase
        .from("workflow_executions")
        .select("id, status, started_at, results")
        .eq("user_id", user.id)
        .order("started_at", { ascending: false })
        .limit(10);
      if (error) throw error;
      return (data ?? []).map((row) => {
        const r = (row.results ?? {}) as { name?: string; input?: string; steps?: StepResult[] };
        return {
          id: row.id,
          name: r.name ?? "Flujo",
          input: r.input ?? "",
          status: row.status,
          startedAt: row.started_at,
          steps: Array.isArray(r.steps) ? r.steps : [],
        };
      });
    },
  });

  const saveWorkflow = useMutation({
    mutationFn: async (w: { name: string; description: string; steps: WorkflowStep[] }) => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Debes iniciar sesión");
      const { error } = await supabase.from("agent_workflows").insert({
        user_id: user.id,
        name: w.name.trim(),
        description: w.description.trim() || null,
        agents: w.steps.map((s) => s.agentId) as unknown as Json,
        steps: w.steps as unknown as Json,
      });
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Flujo guardado");
      queryClient.invalidateQueries({ queryKey: ["agent-workflows"] });
    },
    onError: () => toast.error("No se pudo guardar el flujo"),
  });

  const deleteWorkflow = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("agent_workflows").delete().eq("id", id);
      if (error) throw error;
      return id;
    },
    onSuccess: (id) => {
      if (selected?.id === id) setSelected(null);
      queryClient.invalidateQueries({ queryKey: ["agent-workflows"] });
    },
    onError: () => toast.error("No se pudo eliminar el flujo"),
  });

  const select = (w: WorkflowDefinition) => {
    if (running) return;
    setSelected(w);
    setResults([]);
  };

  const showRun = (run: WorkflowRunRecord) => {
    if (running) return;
    setSelected(null);
    setInput(run.input);
    setResults(run.steps);
  };

  const run = async () => {
    if (!selected || !input.trim() || running) return;
    const flow = selected;
    setRunning(true);
    setResults([]);
    const done: StepResult[] = [];
    let failed = false;

    try {
      for (let i = 0; i < flow.steps.length; i++) {
        setCurrentStep(i);
        const step = flow.steps[i];
        const agent = getAgentById(step.agentId);
        if (!agent) throw new Error(`Agente desconocido: ${step.agentId}`);

        const { data, error } = await supabase.functions.invoke("agent-chat", {
          body: {
            agentType: agent.id,
            systemPrompt: agent.systemPrompt,
            messages: [{ role: "user", content: buildStepMessage(input, step, i, flow.steps.length) }],
            // Every agent reads what the previous ones produced, not only the last one.
            workflowMemory: done.map((d) => ({ agent: d.agent, output: d.output })),
          },
        });
        if (error) throw error;
        const output = typeof data?.response === "string" ? data.response : "";
        if (!output) throw new Error("El agente no devolvió respuesta");

        done.push({ agentId: agent.id, agent: `${agent.name} · ${agent.title}`, output });
        setResults([...done]);
      }
      toast.success("Flujo completado");
    } catch (e) {
      failed = true;
      toast.error(await getFunctionErrorMessage(e, "El flujo se detuvo: " + ((e as Error)?.message || "error desconocido")));
    } finally {
      setRunning(false);
      setCurrentStep(-1);
    }

    if (done.length > 0) {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        await supabase.from("workflow_executions").insert({
          user_id: user.id,
          workflow_id: flow.builtIn ? null : flow.id,
          status: failed ? "failed" : "completed",
          results: { name: flow.name, input: input.trim(), steps: done } as unknown as Json,
          completed_at: new Date().toISOString(),
        });
        queryClient.invalidateQueries({ queryKey: ["workflow-executions"] });
      }
    }
  };

  return {
    templates: WORKFLOW_TEMPLATES,
    custom: custom.data ?? [],
    history: history.data ?? [],
    selected, select, showRun,
    input, setInput,
    results, running, currentStep,
    run, saveWorkflow, deleteWorkflow,
  };
}

export type AgentWorkflows = ReturnType<typeof useAgentWorkflows>;
