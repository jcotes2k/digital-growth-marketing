import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, Loader2, ArrowRight } from "lucide-react";

interface Rec { title: string; reason: string; action: string; phase: string; }

export const SmartRecommender = ({ onAction }: { onAction?: (phase: string) => void }) => {
  const [recs, setRecs] = useState<Rec[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchRecs = async () => {
    setLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      const { data: progress } = await supabase.from("user_progress").select("phase, completed").eq("user_id", user.id);
      const { data, error } = await supabase.functions.invoke("smart-recommendations", { body: { progress: progress || [] } });
      if (!error && data?.recommendations) setRecs(data.recommendations);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchRecs(); }, []);

  return (
    <Card className="border-primary/30 bg-gradient-to-br from-primary/5 to-transparent">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Sparkles className="h-5 w-5 text-primary" />
          Recomendaciones Inteligentes
        </CardTitle>
        <CardDescription>Próximos pasos personalizados según tu avance</CardDescription>
      </CardHeader>
      <CardContent className="space-y-2">
        {loading ? (
          <div className="flex justify-center py-4"><Loader2 className="h-5 w-5 animate-spin text-primary" /></div>
        ) : recs.length === 0 ? (
          <Button variant="outline" size="sm" onClick={fetchRecs}>Generar recomendaciones</Button>
        ) : recs.map((r, i) => (
          <div key={i} className="p-3 rounded-lg bg-background border space-y-1">
            <div className="font-medium text-sm">{r.title}</div>
            <div className="text-xs text-muted-foreground">{r.reason}</div>
            <Button size="sm" variant="ghost" className="h-7 px-2 mt-1" onClick={() => onAction?.(r.phase)}>
              {r.action} <ArrowRight className="h-3 w-3 ml-1" />
            </Button>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};
