import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { clickRate, engagementRate, roi, type MetricInput } from "@/lib/metrics";

export interface PlatformSummary {
  platform: string;
  posts: number;
  views: number;
  reach: number;
  likes: number;
  comments: number;
  shares: number;
  clicks: number;
  investment: number;
  revenue: number;
}

export interface DailyPoint {
  day: string;
  platform: string;
  interactions: number;
  reach: number;
  views: number;
}

export interface MetricRecord {
  id: string;
  measured_at: string;
  platform: string;
  title: string | null;
  views: number;
  reach: number;
  likes: number;
  comments: number;
  shares: number;
  clicks: number;
  investment: number;
  revenue: number;
  source: string;
}

const KEY = ["performance"];
const num = (v: unknown) => Number(v ?? 0);

/** The user's own recorded results: totals per network and per day come aggregated from the database. */
export function usePerformanceData() {
  const queryClient = useQueryClient();
  const refresh = () => {
    queryClient.invalidateQueries({ queryKey: KEY });
  };

  const query = useQuery({
    queryKey: KEY,
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return { platforms: [] as PlatformSummary[], daily: [] as DailyPoint[], records: [] as MetricRecord[] };

      const [summary, daily, records] = await Promise.all([
        supabase.from("content_performance_summary").select("*").eq("user_id", user.id).order("platform"),
        supabase.from("content_performance_daily").select("day, platform, interactions, reach, views").eq("user_id", user.id).order("day", { ascending: false }).order("platform").limit(400),
        supabase.from("content_performance").select("id, measured_at, platform, title, views, reach, likes, comments, shares, clicks, investment, revenue, source").eq("user_id", user.id).order("measured_at", { ascending: false }).order("id").limit(50),
      ]);
      if (summary.error) throw summary.error;
      if (daily.error) throw daily.error;
      if (records.error) throw records.error;

      return {
        platforms: (summary.data ?? []).map((r) => ({
          platform: r.platform ?? "", posts: num(r.posts), views: num(r.views), reach: num(r.reach), likes: num(r.likes),
          comments: num(r.comments), shares: num(r.shares), clicks: num(r.clicks), investment: num(r.investment), revenue: num(r.revenue),
        })),
        daily: (daily.data ?? []).map((r) => ({ day: r.day ?? "", platform: r.platform ?? "", interactions: num(r.interactions), reach: num(r.reach), views: num(r.views) })).reverse(),
        records: (records.data ?? []).map((r) => ({
          ...r, views: num(r.views), reach: num(r.reach), likes: num(r.likes), comments: num(r.comments), shares: num(r.shares), clicks: num(r.clicks),
          investment: num(r.investment), revenue: num(r.revenue),
        })) as MetricRecord[],
      };
    },
  });

  const platforms = query.data?.platforms ?? [];
  const sum = (field: keyof Omit<PlatformSummary, "platform">) => platforms.reduce((acc, p) => acc + p[field], 0);
  const totals = {
    posts: sum("posts"), views: sum("views"), reach: sum("reach"), likes: sum("likes"), comments: sum("comments"),
    shares: sum("shares"), clicks: sum("clicks"), investment: sum("investment"), revenue: sum("revenue"),
  };
  const interactions = totals.likes + totals.comments + totals.shares;

  const addRows = useMutation({
    mutationFn: async ({ rows, source }: { rows: MetricInput[]; source: "manual" | "csv" }) => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Debes iniciar sesión");
      const payload = rows.map((r) => ({
        ...r,
        user_id: user.id,
        source,
        // The stored rates hold up to 999.99.
        engagement_rate: Math.min(engagementRate(r), 999.99),
        conversion_rate: Math.min(clickRate(r), 999.99),
      }));
      for (let i = 0; i < payload.length; i += 500) {
        const { error } = await supabase.from("content_performance").insert(payload.slice(i, i + 500));
        if (error) throw error;
      }
      return rows.length;
    },
    onSuccess: (count) => {
      toast.success(count === 1 ? "Resultado guardado" : `${count} resultados guardados`);
      refresh();
    },
    onError: () => {
      toast.error("No se pudieron guardar los resultados");
      refresh();
    },
  });

  const removeRecord = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("content_performance").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: refresh,
    onError: () => toast.error("No se pudo eliminar el registro"),
  });

  return {
    isLoading: query.isLoading,
    isError: query.isError,
    platforms,
    daily: query.data?.daily ?? [],
    records: query.data?.records ?? [],
    totals,
    interactions,
    engagement: engagementRate(totals),
    roi: roi(totals.investment, totals.revenue),
    hasData: totals.posts > 0,
    addRows,
    removeRecord,
  };
}

export type PerformanceData = ReturnType<typeof usePerformanceData>;
