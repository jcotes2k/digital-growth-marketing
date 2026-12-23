import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { TabsContent } from '@/components/ui/tabs';
import { Sparkles } from 'lucide-react';
import { ImageStyle } from '@/types/ai-image';
import { type AIImageBank } from '@/hooks/use-ai-image-bank';

export const SimpleImageTab = ({ s }: { s: AIImageBank }) => {
  const {
    prompt,
    setPrompt,
    style,
    setStyle,
    isGenerating,
    styleOptions,
    generateImage,
    promptExamples,
  } = s;

  return (
    <>
      <TabsContent value="simple" className="space-y-4 mt-4">
        <div className="space-y-2">
          <Label htmlFor="prompt">Describe la imagen</Label>
          <Textarea
            id="prompt"
            placeholder="Ej: Un diseño moderno de redes sociales con colores vibrantes..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="min-h-[100px]"
          />
          <div className="flex flex-wrap gap-2">
            <span className="text-sm text-muted-foreground">Ejemplos:</span>
            {promptExamples.map((example, i) => (
              <Badge 
                key={i} 
                variant="outline" 
                className="cursor-pointer hover:bg-secondary"
                onClick={() => setPrompt(example)}
              >
                {example.slice(0, 30)}...
              </Badge>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <Label>Estilo de Imagen</Label>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
            {styleOptions.map((option) => {
              const Icon = option.icon;
              return (
                <Card
                  key={option.value}
                  className={`cursor-pointer transition-all hover:shadow-md p-2 ${
                    style === option.value ? 'ring-2 ring-primary' : ''
                  }`}
                  onClick={() => setStyle(option.value as ImageStyle)}
                >
                  <div className="text-center">
                    <Icon className="h-6 w-6 mx-auto mb-1" />
                    <p className="text-xs font-medium">{option.label}</p>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        <Button 
          onClick={generateImage} 
          disabled={isGenerating || !prompt.trim()}
          className="w-full"
          size="lg"
        >
          {isGenerating ? (
            <>
              <Sparkles className="h-4 w-4 mr-2 animate-spin" />
              Generando...
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4 mr-2" />
              Generar Imagen
            </>
          )}
        </Button>
      </TabsContent>
    </>
  );
};
