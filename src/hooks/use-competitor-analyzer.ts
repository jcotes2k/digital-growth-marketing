import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';

export interface CompetitorAnalysisResult {
  industryOverview: string;
  competitors: Array<{
    name: string;
    strengths: string[];
    weaknesses: string[];
    pricing?: string;
    positioning?: string;
  }>;
  swot: {
    strengths: string[];
    weaknesses: string[];
    opportunities: string[];
    threats: string[];
  };
  marketGaps: string[];
  competitiveAdvantages: string[];
  threats: string[];
  recommendations: string[];
}

export function useCompetitorAnalyzer() {
  const [formData, setFormData] = useState({
    industry: '',
    businessDescription: '',
    targetMarket: '',
    competitorUrls: '',
    analysisDepth: 'detailed' as 'basic' | 'detailed' | 'comprehensive'
  });
  const [analysis, setAnalysis] = useState<CompetitorAnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const generateAnalysis = async () => {
    if (!formData.industry || !formData.businessDescription || !formData.targetMarket) {
      toast({
        title: "Campos requeridos",
        description: "Por favor completa todos los campos obligatorios",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);
    try {
      const competitorUrls = formData.competitorUrls 
        ? formData.competitorUrls.split('\n').filter(url => url.trim())
        : [];

      const { data, error } = await supabase.functions.invoke('competitor-analyzer', {
        body: {
          industry: formData.industry,
          businessDescription: formData.businessDescription,
          targetMarket: formData.targetMarket,
          competitorUrls,
          analysisDepth: formData.analysisDepth
        }
      });

      if (error) throw error;

      // Parse the AI response
      try {
        const parsedAnalysis = JSON.parse(data.analysis);
        setAnalysis(parsedAnalysis);
        toast({
          title: "Análisis completado",
          description: "El análisis competitivo ha sido generado exitosamente"
        });
      } catch {
        // If JSON parsing fails, create a structured response from the text
        setAnalysis({
          industryOverview: data.analysis,
          competitors: [],
          swot: { strengths: [], weaknesses: [], opportunities: [], threats: [] },
          marketGaps: [],
          competitiveAdvantages: [],
          threats: [],
          recommendations: []
        });
      }
    } catch (error) {
      console.error('Error generating analysis:', error);
      toast({
        title: "Error",
        description: "No se pudo generar el análisis. Inténtalo de nuevo.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = async () => {
    if (!analysis) return;
    
    const text = `ANÁLISIS COMPETITIVO

PANORAMA DE LA INDUSTRIA:
${analysis.industryOverview}

COMPETIDORES PRINCIPALES:
${analysis.competitors.map(comp => `
• ${comp.name}
  Fortalezas: ${comp.strengths.join(', ')}
  Debilidades: ${comp.weaknesses.join(', ')}
`).join('')}

ANÁLISIS SWOT:
Fortalezas: ${analysis.swot.strengths.join(', ')}
Debilidades: ${analysis.swot.weaknesses.join(', ')}
Oportunidades: ${analysis.swot.opportunities.join(', ')}
Amenazas: ${analysis.swot.threats.join(', ')}

BRECHAS DE MERCADO:
${analysis.marketGaps.map(gap => `• ${gap}`).join('\n')}

VENTAJAS COMPETITIVAS:
${analysis.competitiveAdvantages.map(advantage => `• ${advantage}`).join('\n')}

RECOMENDACIONES:
${analysis.recommendations.map(rec => `• ${rec}`).join('\n')}`;

    await navigator.clipboard.writeText(text);
    toast({
      title: "Copiado",
      description: "Análisis copiado al portapapeles"
    });
  };

  const downloadAnalysis = () => {
    if (!analysis) return;
    
    const text = `ANÁLISIS COMPETITIVO - ${new Date().toLocaleDateString()}

INFORMACIÓN DEL NEGOCIO:
- Industria: ${formData.industry}
- Descripción: ${formData.businessDescription}
- Mercado objetivo: ${formData.targetMarket}

PANORAMA DE LA INDUSTRIA:
${analysis.industryOverview}

COMPETIDORES PRINCIPALES:
${analysis.competitors.map(comp => `
${comp.name}
- Fortalezas: ${comp.strengths.join(', ')}
- Debilidades: ${comp.weaknesses.join(', ')}
${comp.pricing ? `- Precios: ${comp.pricing}` : ''}
${comp.positioning ? `- Posicionamiento: ${comp.positioning}` : ''}
`).join('')}

ANÁLISIS SWOT:
Fortalezas: ${analysis.swot.strengths.join(', ')}
Debilidades: ${analysis.swot.weaknesses.join(', ')}
Oportunidades: ${analysis.swot.opportunities.join(', ')}
Amenazas: ${analysis.swot.threats.join(', ')}

BRECHAS DE MERCADO:
${analysis.marketGaps.map(gap => `• ${gap}`).join('\n')}

VENTAJAS COMPETITIVAS POTENCIALES:
${analysis.competitiveAdvantages.map(advantage => `• ${advantage}`).join('\n')}

AMENAZAS COMPETITIVAS:
${analysis.threats.map(threat => `• ${threat}`).join('\n')}

RECOMENDACIONES ESTRATÉGICAS:
${analysis.recommendations.map(rec => `• ${rec}`).join('\n')}

---
Análisis generado el ${new Date().toLocaleString()}`;

    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `analisis-competitivo-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return {
    formData,
    setFormData,
    analysis,
    setAnalysis,
    isLoading,
    setIsLoading,
    toast,
    handleInputChange,
    generateAnalysis,
    copyToClipboard,
    downloadAnalysis,
  };
}

export type CompetitorAnalyzer = ReturnType<typeof useCompetitorAnalyzer>;
