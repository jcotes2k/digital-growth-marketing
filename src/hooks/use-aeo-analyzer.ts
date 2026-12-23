import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';

export interface AEOAnalysis {
  id: string;
  content: string;
  topic: string;
  overallScore: number;
  aiReadinessScore: number;
  structureAnalysis: {
    score: number;
    hasDirectAnswers: boolean;
    hasClearStructure: boolean;
    hasFactualClaims: boolean;
    suggestions: string[];
  };
  questionOptimization: {
    score: number;
    targetQuestions: string[];
    missingQuestions: string[];
  };
  contentQuality: {
    score: number;
    authoritySignals: string[];
    missingSignals: string[];
    citationOpportunities: string[];
  };
  snippetOptimization: {
    score: number;
    potentialSnippets: { type: string; content: string; question: string }[];
    improvements: string[];
  };
  voiceSearchOptimization: {
    score: number;
    conversationalKeywords: string[];
    longTailQueries: string[];
  };
  entityOptimization: {
    entities: { name: string; type: string; confidence: number }[];
    missingEntities: string[];
  };
  recommendations: { priority: 'high' | 'medium' | 'low'; action: string; impact: string }[];
  createdAt: Date;
}

export function useAEOAnalyzer() {
  const [content, setContent] = useState('');
  const [topic, setTopic] = useState('');
  const [targetQuestions, setTargetQuestions] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<AEOAnalysis | null>(null);
  const { toast } = useToast();

  const analyzeContent = async () => {
    if (!content.trim()) {
      toast({
        title: "Contenido requerido",
        description: "Por favor ingresa contenido para analizar",
        variant: "destructive"
      });
      return;
    }

    setIsAnalyzing(true);
    try {
      const { data, error } = await supabase.functions.invoke('aeo-analyzer', {
        body: { 
          content, 
          topic, 
          targetQuestions: targetQuestions.split('\n').filter(q => q.trim()) 
        }
      });

      if (error) throw error;

      const newAnalysis: AEOAnalysis = {
        id: crypto.randomUUID(),
        content,
        topic,
        overallScore: data.overallScore,
        aiReadinessScore: data.aiReadinessScore,
        structureAnalysis: data.structureAnalysis,
        questionOptimization: data.questionOptimization,
        contentQuality: data.contentQuality,
        snippetOptimization: data.snippetOptimization,
        voiceSearchOptimization: data.voiceSearchOptimization,
        entityOptimization: data.entityOptimization,
        recommendations: data.recommendations,
        createdAt: new Date()
      };

      setAnalysis(newAnalysis);
      toast({ title: "Análisis completado", description: "El análisis AEO ha sido generado" });
    } catch (error) {
      console.error('Error analyzing AEO:', error);
      toast({
        title: "Error",
        description: "No se pudo realizar el análisis. Inténtalo de nuevo.",
        variant: "destructive"
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: "Copiado", description: "Texto copiado al portapapeles" });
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

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-yellow-500';
      default: return 'bg-blue-500';
    }
  };

  return {
    content,
    setContent,
    topic,
    setTopic,
    targetQuestions,
    setTargetQuestions,
    isAnalyzing,
    setIsAnalyzing,
    analysis,
    setAnalysis,
    toast,
    analyzeContent,
    copyToClipboard,
    getScoreColor,
    getScoreBg,
    getPriorityColor,
  };
}

export type AEOAnalyzerState = ReturnType<typeof useAEOAnalyzer>;
