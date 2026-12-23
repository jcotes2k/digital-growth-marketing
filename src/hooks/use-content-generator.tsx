import { useState } from 'react';
import type { Json } from "@/integrations/supabase/types";
import { useForm } from 'react-hook-form';
import { Copy } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { ContentVariant } from '@/types/content-variant';
import { analyzeContentQuality, ContentScore } from '@/utils/content-scorer';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

export interface ContentGeneratorFormData {
  contentType: string;
  topic: string;
  tone: string;
  audience: string;
}
export const useContentGenerator = () => {
  const [variants, setVariants] = useState<ContentVariant[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(null);
  const [adaptedContent, setAdaptedContent] = useState<Record<string, ContentVariant>>({});
  const [adaptingTo, setAdaptingTo] = useState<string | null>(null);
  const [contentScores, setContentScores] = useState<Record<string, ContentScore>>({});
  const [activeTab, setActiveTab] = useState('generator');
  const [historyRefreshTrigger, setHistoryRefreshTrigger] = useState(0);
  const [scheduleDialogOpen, setScheduleDialogOpen] = useState(false);
  const [variantToSchedule, setVariantToSchedule] = useState<ContentVariant | null>(null);
  const [scheduleDate, setScheduleDate] = useState<Date>();
  const [scheduleTime, setScheduleTime] = useState('12:00');
  const [schedulePlatform, setSchedulePlatform] = useState('');
  const [isScheduling, setIsScheduling] = useState(false);
  const [metricsForTrends, setMetricsForTrends] = useState<Record<string, unknown>[]>([]);
  const [comparisonsForTrends, setComparisonsForTrends] = useState<Record<string, unknown>[]>([]);
  const { toast } = useToast();

  const form = useForm<ContentGeneratorFormData>({
    defaultValues: {
      contentType: '',
      topic: '',
      tone: '',
      audience: '',
    },
  });

  const contentTypes = [
    { value: 'social-post', label: 'Post para Redes Sociales' },
    { value: 'blog-post', label: 'Artículo de Blog' },
    { value: 'email', label: 'Email Marketing' },
    { value: 'ad-copy', label: 'Copy para Anuncios' },
    { value: 'product-description', label: 'Descripción de Producto' },
    { value: 'landing-page', label: 'Texto para Landing Page' },
    { value: 'newsletter', label: 'Newsletter' },
    { value: 'video-script', label: 'Guion para Video' },
  ];

  const tones = [
    { value: 'professional', label: 'Profesional' },
    { value: 'casual', label: 'Casual' },
    { value: 'friendly', label: 'Amigable' },
    { value: 'persuasive', label: 'Persuasivo' },
    { value: 'educational', label: 'Educativo' },
    { value: 'humorous', label: 'Divertido' },
    { value: 'inspiring', label: 'Inspirador' },
    { value: 'urgent', label: 'Urgente' },
  ];

  const onSubmit = async (data: ContentGeneratorFormData) => {
    setIsGenerating(true);
    setVariants([]);
    setSelectedVariantId(null);

    try {
      // Obtener datos estratégicos del localStorage (si existen)
      const strategicData = {
        buyerPersona: localStorage.getItem('buyerPersonaData'),
        contentStrategy: localStorage.getItem('contentStrategyData'),
        intelligentStrategy: localStorage.getItem('intelligentContentStrategyData'),
      };

      const { data: functionData, error: functionError } = await supabase.functions.invoke('content-generator', {
        body: {
          contentType: data.contentType,
          topic: data.topic,
          tone: data.tone,
          audience: data.audience,
          strategy: strategicData,
        }
      });

      if (functionError) {
        // Detectar errores específicos de rate limit o pago
        const errorMessage = functionError.message || '';
        const errorStatus = (functionError as { status?: number }).status;
        
        if (errorMessage.includes('429') || errorStatus === 429) {
          toast({
            title: "Límite de solicitudes alcanzado",
            description: "Por favor espera un momento e intenta nuevamente",
            variant: "destructive",
          });
          return;
        }
        if (errorMessage.includes('402') || errorStatus === 402) {
          toast({
            title: "Créditos agotados",
            description: "Contacta al administrador para agregar más créditos",
            variant: "destructive",
          });
          return;
        }
        throw functionError;
      }

      setVariants(functionData.variants);
      setSelectedVariantId(functionData.variants[0]?.id || null);
      
      // Analyze content quality for each variant
      const scores: Record<string, ContentScore> = {};
      functionData.variants.forEach((variant: ContentVariant) => {
        scores[variant.id] = analyzeContentQuality(variant.content, variant.hashtags);
      });
      setContentScores(scores);
      
      // Save variants to database
      await saveVariantsToHistory(functionData.variants, data.topic, scores);
      
      toast({
        title: "Variantes generadas exitosamente",
        description: `Se generaron ${functionData.variants.length} variantes de contenido con análisis de calidad`,
      });
    } catch (error) {
      console.error('Error generating content:', error);
      toast({
        title: "Error al generar contenido",
        description: "Por favor intenta nuevamente",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const saveVariantsToHistory = async (variants: ContentVariant[], topic: string, scores: Record<string, ContentScore>) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const recordsToInsert = variants.map(variant => ({
        user_id: user.id,
        content: variant.content,
        style: variant.style,
        platform: variant.bestFor || null,
        hashtags: variant.hashtags,
        score_data: scores[variant.id] as unknown as Json,
        topic: topic,
      }));

      const { error } = await supabase
        .from('generated_content')
        .insert(recordsToInsert);

      if (error) {
        console.error('Error inserting records:', error);
        return;
      }

      setHistoryRefreshTrigger(prev => prev + 1);
    } catch (error) {
      console.error('Error saving to history:', error);
    }
  };

  const toggleFavorite = (variantId: string) => {
    setVariants(prev => prev.map(v => 
      v.id === variantId ? { ...v, isFavorite: !v.isFavorite } : v
    ));
  };

  const copyVariantToClipboard = async (variant: ContentVariant) => {
    try {
      await navigator.clipboard.writeText(variant.content);
      toast({
        title: "Copiado al portapapeles",
        description: "El contenido ha sido copiado",
      });
    } catch (error) {
      toast({
        title: "Error al copiar",
        description: "No se pudo copiar el contenido",
        variant: "destructive",
      });
    }
  };

  const downloadVariantAsText = (variant: ContentVariant) => {
    const blob = new Blob([variant.content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `contenido-${variant.style.toLowerCase()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast({
      title: "Archivo descargado",
      description: "El contenido se ha guardado como archivo de texto",
    });
  };

  const adaptToPlatform = async (variant: ContentVariant, platform: string) => {
    setAdaptingTo(platform);
    try {
      const { data, error } = await supabase.functions.invoke('content-generator', {
        body: {
          adaptTo: platform,
          existingContent: variant.content,
        }
      });

      if (error) throw error;

      const adaptedVariant = data.variants[0];
      setAdaptedContent(prev => ({
        ...prev,
        [platform]: {
          ...adaptedVariant,
          id: `adapted-${platform}`,
        }
      }));

      toast({
        title: "Contenido adaptado",
        description: `Contenido optimizado para ${platform}`,
      });
    } catch (error) {
      console.error('Error adapting content:', error);
      toast({
        title: "Error al adaptar",
        description: error.message || 'No se pudo adaptar el contenido',
        variant: "destructive",
      });
    } finally {
      setAdaptingTo(null);
    }
  };

  const platforms = [
    { id: 'instagram', name: 'Instagram', chars: '2200', color: 'bg-gold-strong' },
    { id: 'linkedin', name: 'LinkedIn', chars: '3000', color: 'bg-primary' },
    { id: 'twitter', name: 'Twitter/X', chars: '280', color: 'bg-black' },
    { id: 'facebook', name: 'Facebook', chars: '500', color: 'bg-primary' },
    { id: 'tiktok', name: 'TikTok', chars: '2200', color: 'bg-slate-900' },
  ];

  const selectedVariant = variants.find(v => v.id === selectedVariantId);

  const handleReuseContent = (content: string, hashtags: string[]) => {
    form.setValue('topic', content.substring(0, 100));
    setActiveTab('generator');
    toast({
      title: "Contenido reutilizado",
      description: "El tema se ha copiado al generador",
    });
  };

  const fetchMetricsForTrends = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data: metricsData, error: metricsError } = await supabase
        .from('content_performance')
        .select(`
          *,
          content:generated_content(content, style, platform)
        `)
        .order('measured_at', { ascending: false });

      if (metricsError) throw metricsError;

      // Calculate comparisons
      const styleGroups: Record<string, NonNullable<typeof metricsData>> = {};
      (metricsData || []).forEach(metric => {
        const style = metric.content?.style || 'Unknown';
        if (!styleGroups[style]) {
          styleGroups[style] = [];
        }
        styleGroups[style].push(metric);
      });

      const comparisonData = Object.entries(styleGroups).map(([style, metrics]) => {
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

      setMetricsForTrends(metricsData || []);
      setComparisonsForTrends(comparisonData);
    } catch (error) {
      console.error('Error fetching metrics for trends:', error);
    }
  };

  const openScheduleDialog = (variant: ContentVariant) => {
    setVariantToSchedule(variant);
    setSchedulePlatform(variant.bestFor || '');
    setScheduleDialogOpen(true);
  };

  const scheduleToCalendar = async () => {
    if (!variantToSchedule || !scheduleDate || !schedulePlatform) {
      toast({
        title: "Faltan datos",
        description: "Por favor selecciona fecha y plataforma",
        variant: "destructive",
      });
      return;
    }

    setIsScheduling(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        toast({
          title: "No autenticado",
          description: "Debes iniciar sesión para programar publicaciones",
          variant: "destructive",
        });
        return;
      }

      const [hours, minutes] = scheduleTime.split(':');
      const scheduledDateTime = new Date(scheduleDate);
      scheduledDateTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);

      const { error } = await supabase.from('editorial_calendar').insert({
        user_id: user.id,
        title: `Post ${variantToSchedule.style}`,
        content: variantToSchedule.content,
        platform: schedulePlatform,
        content_type: 'social-post',
        scheduled_date: format(scheduleDate, 'yyyy-MM-dd'),
        scheduled_time: scheduleTime,
        status: 'planned',
        tags: variantToSchedule.hashtags,
        generated_by_ai: true,
      });

      if (error) throw error;

      toast({
        title: "Programado exitosamente",
        description: `Publicación programada para ${format(scheduleDate, 'PPP', { locale: es })} a las ${scheduleTime}`,
      });

      setScheduleDialogOpen(false);
      setVariantToSchedule(null);
      setScheduleDate(undefined);
      setScheduleTime('12:00');
      setSchedulePlatform('');
    } catch (error) {
      console.error('Error scheduling:', error);
      toast({
        title: "Error al programar",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsScheduling(false);
    }
  };

  return {
    variants,
    setVariants,
    isGenerating,
    setIsGenerating,
    selectedVariantId,
    setSelectedVariantId,
    adaptedContent,
    setAdaptedContent,
    adaptingTo,
    setAdaptingTo,
    contentScores,
    setContentScores,
    activeTab,
    setActiveTab,
    historyRefreshTrigger,
    setHistoryRefreshTrigger,
    scheduleDialogOpen,
    setScheduleDialogOpen,
    variantToSchedule,
    setVariantToSchedule,
    scheduleDate,
    setScheduleDate,
    scheduleTime,
    setScheduleTime,
    schedulePlatform,
    setSchedulePlatform,
    isScheduling,
    setIsScheduling,
    metricsForTrends,
    setMetricsForTrends,
    comparisonsForTrends,
    setComparisonsForTrends,
    toast,
    form,
    contentTypes,
    tones,
    onSubmit,
    saveVariantsToHistory,
    toggleFavorite,
    copyVariantToClipboard,
    downloadVariantAsText,
    adaptToPlatform,
    platforms,
    selectedVariant,
    handleReuseContent,
    fetchMetricsForTrends,
    openScheduleDialog,
    scheduleToCalendar,
  };
};

export type ContentGenerator = ReturnType<typeof useContentGenerator>;
