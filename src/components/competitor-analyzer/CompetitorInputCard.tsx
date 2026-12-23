import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search } from 'lucide-react';
import { type CompetitorAnalyzer } from '@/hooks/use-competitor-analyzer';

export const CompetitorInputCard = ({ s }: { s: CompetitorAnalyzer }) => {
  const {
    formData,
    isLoading,
    handleInputChange,
    generateAnalysis,
  } = s;

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-6 w-6" />
            Análisis Competitivo con IA
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="industry">Industria *</Label>
              <Input
                id="industry"
                placeholder="ej. SaaS, E-commerce, Fintech..."
                value={formData.industry}
                onChange={(e) => handleInputChange('industry', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="targetMarket">Mercado Objetivo *</Label>
              <Input
                id="targetMarket"
                placeholder="ej. Pequeñas empresas, millennials, profesionales..."
                value={formData.targetMarket}
                onChange={(e) => handleInputChange('targetMarket', e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="businessDescription">Descripción del Negocio *</Label>
            <Textarea
              id="businessDescription"
              placeholder="Describe tu negocio, productos/servicios, propuesta de valor..."
              value={formData.businessDescription}
              onChange={(e) => handleInputChange('businessDescription', e.target.value)}
              className="min-h-[100px]"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="competitorUrls">URLs de Competidores (opcional)</Label>
            <Textarea
              id="competitorUrls"
              placeholder="Una URL por línea&#10;https://competitor1.com&#10;https://competitor2.com"
              value={formData.competitorUrls}
              onChange={(e) => handleInputChange('competitorUrls', e.target.value)}
              className="min-h-[80px]"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="analysisDepth">Profundidad del Análisis</Label>
            <Select value={formData.analysisDepth} onValueChange={(value) => handleInputChange('analysisDepth', value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="basic">Básico - Vista general rápida</SelectItem>
                <SelectItem value="detailed">Detallado - Análisis completo</SelectItem>
                <SelectItem value="comprehensive">Exhaustivo - Análisis profundo</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button 
            onClick={generateAnalysis} 
            disabled={isLoading}
            className="w-full"
          >
            {isLoading ? 'Analizando...' : 'Generar Análisis Competitivo'}
          </Button>
        </CardContent>
      </Card>
    </>
  );
};
