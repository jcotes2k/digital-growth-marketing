import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Bot, Sparkles, Brain } from 'lucide-react';
import { type AEOAnalyzerState } from '@/hooks/use-aeo-analyzer';

export const AEOInputCard = ({ s }: { s: AEOAnalyzerState }) => {
  const {
    content,
    setContent,
    topic,
    setTopic,
    targetQuestions,
    setTargetQuestions,
    isAnalyzing,
    analyzeContent,
  } = s;

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bot className="h-6 w-6" />
            Analizador AEO (AI Engine Optimization)
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Optimiza tu contenido para aparecer en respuestas de IA como ChatGPT, Perplexity, Claude y Gemini
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Tema principal</Label>
            <Input
              placeholder="Ej: Marketing de contenidos para PYMES"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label>Contenido a analizar</Label>
            <Textarea
              placeholder="Pega aquí tu artículo, página web o contenido que quieres optimizar para IA..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="min-h-[150px]"
            />
          </div>

          <div className="space-y-2">
            <Label>Preguntas objetivo (una por línea, opcional)</Label>
            <Textarea
              placeholder="¿Qué es marketing de contenidos?&#10;¿Cómo crear una estrategia de contenido?&#10;¿Cuáles son los beneficios del marketing de contenidos?"
              value={targetQuestions}
              onChange={(e) => setTargetQuestions(e.target.value)}
              className="min-h-[80px]"
            />
          </div>

          <Button 
            onClick={analyzeContent} 
            disabled={isAnalyzing || !content.trim()}
            className="w-full"
            size="lg"
          >
            {isAnalyzing ? (
              <>
                <Sparkles className="h-4 w-4 mr-2 animate-spin" />
                Analizando para IA...
              </>
            ) : (
              <>
                <Brain className="h-4 w-4 mr-2" />
                Analizar Optimización para IA
              </>
            )}
          </Button>
        </CardContent>
      </Card>
    </>
  );
};
