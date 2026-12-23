import { useState, useEffect } from 'react';
import type { Tables } from '@/integrations/supabase/types';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

export interface PerformanceMetric {
  id: string;
  content_id: string;
  platform: string;
  views: number;
  likes: number;
  comments: number;
  shares: number;
  clicks: number;
  reach: number;
  engagement_rate: number;
  conversion_rate: number;
  notes: string;
  measured_at: string;
  content?: {
    content: string;
    style: string;
    platform: string;
  };
}

export interface ContentComparison {
  style: string;
  avgViews: number;
  avgLikes: number;
  avgEngagement: number;
  totalPosts: number;
}

export function useABTesting() {
  const [metrics, setMetrics] = useState<PerformanceMetric[]>([]);
  const [comparisons, setComparisons] = useState<ContentComparison[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [addMetricOpen, setAddMetricOpen] = useState(false);
  const [selectedContentId, setSelectedContentId] = useState('');
  const [availableContent, setAvailableContent] = useState<Tables<'generated_content'>[]>([]);
  const { toast } = useToast();

  const [metricForm, setMetricForm] = useState({
    platform: '',
    views: 0,
    likes: 0,
    comments: 0,
    shares: 0,
    clicks: 0,
    reach: 0,
    notes: '',
  });

  useEffect(() => {
    fetchMetrics();
    fetchAvailableContent();
  }, []);

  useEffect(() => {
    if (metrics.length > 0) {
      calculateComparisons();
    }
  }, [metrics]);

  const fetchAvailableContent = async () => {
    try {
      const { data, error } = await supabase
        .from('generated_content')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50);

      if (error) throw error;
      setAvailableContent(data || []);
    } catch (error) {
      console.error('Error fetching content:', error);
    }
  };

  const fetchMetrics = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data: metricsData, error } = await supabase
        .from('content_performance')
        .select(`
          *,
          content:generated_content(content, style, platform)
        `)
        .order('measured_at', { ascending: false });

      if (error) throw error;
      setMetrics(metricsData || []);
    } catch (error) {
      console.error('Error fetching metrics:', error);
      toast({
        title: "Error al cargar métricas",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const calculateComparisons = () => {
    const styleGroups: Record<string, PerformanceMetric[]> = {};

    metrics.forEach(metric => {
      const style = metric.content?.style || 'Sin estilo';
      if (!styleGroups[style]) {
        styleGroups[style] = [];
      }
      styleGroups[style].push(metric);
    });

    const comparisonData: ContentComparison[] = Object.entries(styleGroups).map(([style, metrics]) => {
      const totalViews = metrics.reduce((sum, m) => sum + (m.views || 0), 0);
      const totalLikes = metrics.reduce((sum, m) => sum + (m.likes || 0), 0);
      const totalEngagement = metrics.reduce((sum, m) => sum + (m.engagement_rate || 0), 0);

      return {
        style,
        avgViews: Math.round(totalViews / metrics.length),
        avgLikes: Math.round(totalLikes / metrics.length),
        avgEngagement: parseFloat((totalEngagement / metrics.length).toFixed(2)),
        totalPosts: metrics.length,
      };
    });

    setComparisons(comparisonData.sort((a, b) => b.avgEngagement - a.avgEngagement));
  };

  const addMetric = async () => {
    if (!selectedContentId || !metricForm.platform) {
      toast({
        title: "Faltan datos",
        description: "Selecciona contenido y plataforma",
        variant: "destructive",
      });
      return;
    }

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const engagementRate = metricForm.views > 0
        ? parseFloat((((metricForm.likes + metricForm.comments + metricForm.shares) / metricForm.views) * 100).toFixed(2))
        : 0;

      const conversionRate = metricForm.clicks > 0 && metricForm.views > 0
        ? parseFloat(((metricForm.clicks / metricForm.views) * 100).toFixed(2))
        : 0;

      const { error } = await supabase.from('content_performance').insert({
        user_id: user.id,
        content_id: selectedContentId,
        platform: metricForm.platform,
        views: metricForm.views,
        likes: metricForm.likes,
        comments: metricForm.comments,
        shares: metricForm.shares,
        clicks: metricForm.clicks,
        reach: metricForm.reach,
        engagement_rate: engagementRate,
        conversion_rate: conversionRate,
        notes: metricForm.notes,
      });

      if (error) throw error;

      toast({
        title: "Métrica agregada",
        description: "Los datos de rendimiento se han guardado",
      });

      setAddMetricOpen(false);
      setMetricForm({
        platform: '',
        views: 0,
        likes: 0,
        comments: 0,
        shares: 0,
        clicks: 0,
        reach: 0,
        notes: '',
      });
      setSelectedContentId('');
      fetchMetrics();
    } catch (error) {
      toast({
        title: "Error al agregar métrica",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const COLORS = ['#C8500A', '#C9A227', '#2B2F36', '#F08A3C', '#8A8F98'];

  return {
    metrics,
    setMetrics,
    comparisons,
    setComparisons,
    isLoading,
    setIsLoading,
    addMetricOpen,
    setAddMetricOpen,
    selectedContentId,
    setSelectedContentId,
    availableContent,
    setAvailableContent,
    toast,
    metricForm,
    setMetricForm,
    fetchAvailableContent,
    fetchMetrics,
    calculateComparisons,
    addMetric,
    COLORS,
  };
}

export type ABTesting = ReturnType<typeof useABTesting>;
