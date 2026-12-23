import { formatDistanceToNow } from "date-fns";
import { es } from "date-fns/locale";
import { Badge } from "@/components/ui/badge";
import type { AgentWorkflows } from "@/hooks/use-agent-workflows";

export const WorkflowHistory = ({ s }: { s: AgentWorkflows }) => {
  if (s.history.length === 0) return null;
  return (
    <div>
      <h3 className="mb-2 text-sm font-medium text-muted-foreground">Ejecuciones recientes</h3>
      <ul className="space-y-1">
        {s.history.map((run) => (
          <li key={run.id}>
            <button type="button" onClick={() => s.showRun(run)} className="flex w-full items-center gap-2 rounded-md border px-3 py-2 text-left text-sm hover:border-primary">
              <span className="font-medium">{run.name}</span>
              <span className="min-w-0 flex-1 truncate text-muted-foreground">{run.input}</span>
              {run.status === "failed" && <Badge variant="outline">Incompleto</Badge>}
              <span className="shrink-0 text-xs text-muted-foreground">{formatDistanceToNow(new Date(run.startedAt), { locale: es, addSuffix: true })}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};
