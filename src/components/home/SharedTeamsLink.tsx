import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";

/** Shown on the home page only to users who belong to a team or have a pending invitation. */
export const SharedTeamsLink = () => {
  const { data: count = 0 } = useQuery({
    queryKey: ["my-team-memberships-count"],
    queryFn: async () => {
      const { data, error } = await supabase.rpc("my_team_memberships");
      if (error) throw error;
      return (data ?? []).length;
    },
  });
  if (count === 0) return null;
  return (
    <Button asChild size="sm" variant="outline">
      <Link to="/equipos"><Users className="mr-1 h-4 w-4" />Mis equipos ({count})</Link>
    </Button>
  );
};
