import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePageMeta } from "@/hooks/use-page-meta";
import { useTeamCollaboration } from "@/hooks/use-team-collaboration";
import { SharedTeams } from "@/components/team-collaboration/SharedTab";

/** Calendars other accounts share with the signed-in user. Open to every plan: the owner pays for collaboration. */
export default function SharedTeamsPage() {
  usePageMeta({ title: "Mis equipos — AI Content Lab", noindex: true });
  const s = useTeamCollaboration();

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="mx-auto max-w-4xl space-y-6">
        <Button asChild variant="outline" size="sm">
          <Link to="/"><ArrowLeft className="mr-2 h-4 w-4" />Volver al inicio</Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold">Mis equipos</h1>
          <p className="mt-1 text-muted-foreground">Calendarios que otras cuentas comparten contigo y las invitaciones que tienes pendientes.</p>
        </div>
        <SharedTeams s={s} />
      </div>
    </div>
  );
}
