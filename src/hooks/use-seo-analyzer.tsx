import { useState } from 'react';
import { CheckCircle2, XCircle, AlertTriangle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';

export interface SEOAnalysis {
  id: string;
  url?: string;
  content: string;
  overallScore: number;
  titleAnalysis: {
    score: number;
    length: number;
    hasKeyword: boolean;
    suggestions: string[];
  };
  metaAnalysis: {
    score: number;
    length: number;
    hasKeyword: boolean;
    suggestions: string[];
  };
  contentAnalysis: {
    score: number;
    wordCount: number;
    keywordDensity: number;
    readabilityScore: number;
    headingsCount: number;
    suggestions: string[];
  };
  technicalSEO: {
    score: number;
    issues: { type: 'error' | 'warning' | 'info'; message: string }[];
  };
  keywords: {
    primary: string;
    secondary: string[];
    lsiKeywords: string[];
  };
  competitors: {
    averageWordCount: number;
    suggestedWordCount: number;
    topKeywords: string[];
  };
  recommendations: string[];
  createdAt: Date;
}

export function useSEOAnalyzer() {
  const [content, setContent] = useState('');
  const [url, setUrl] = useState('');
  const [targetKeyword, setTargetKeyword] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<SEOAnalysis | null>(null);
  const { toast } = useToast();

  const analyzeContent = async () => {
    if (!content.trim() && !url.trim()) {
      toast({
        title: "Contenido requerido",
        description: "Por favor ingresa contenido o una URL para analizar",
        variant: "destructive"
      });
      return;
    }

    setIsAnalyzing(true);
    try {
      const { data, error } = await supabase.functions.invoke('seo-analyzer', {
        body: { content, url, targetKeyword }
      });

      if (error) throw error;

      const newAnalysis: SEOAnalysis = {
        id: crypto.randomUUID(),
        url,
        content,
        overallScore: data.overallScore,
        titleAnalysis: data.titleAnalysis,
        metaAnalysis: data.metaAnalysis,
        contentAnalysis: data.contentAnalysis,
        technicalSEO: data.technicalSEO,
        keywords: data.keywords,
        competitors: data.competitors,
        recommendations: data.recommendations,
        createdAt: new Date()
      };

      setAnalysis(newAnalysis);
      toast({ title: "Análisis completado", description: "El análisis SEO ha sido generado" });
    } catch (error) {
      console.error('Error analyzing SEO:', error);
      toast({
        title: "Error",
        description: "No se pudo realizar el análisis. Inténtalo de nuevo.",
        variant: "destructive"
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-500';
    if (score >= 60) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getScoreBg = (score: number) => {
    if (score >= 80) return 'bg-green-500';
    if (score >= 60) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getIssueIcon = (type: string) => {
    switch (type) {
      case 'error': return <XCircle className="h-4 w-4 text-red-500" />;
      case 'warning': return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      default: return <CheckCircle2 className="h-4 w-4 text-blue-500" />;
    }
  };

  return {
    content,
    setContent,
    url,
    setUrl,
    targetKeyword,
    setTargetKeyword,
    isAnalyzing,
    setIsAnalyzing,
    analysis,
    setAnalysis,
    toast,
    analyzeContent,
    getScoreColor,
    getScoreBg,
    getIssueIcon,
  };
}

export type SEOAnalyzerState = ReturnType<typeof useSEOAnalyzer>;
