import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { TabsContent } from '@/components/ui/tabs';
import { Checkbox } from '@/components/ui/checkbox';
import { Sparkles, Layers } from 'lucide-react';
import { ImageStyle, SocialMediaPlatform, PLATFORM_FORMATS, PLATFORM_LABELS } from '@/types/ai-image';
import { type AIImageBank } from '@/hooks/use-ai-image-bank';

export const MultiPlatformTab = ({ s }: { s: AIImageBank }) => {
  const {
    style,
    setStyle,
    multiPlatforms,
    multiPrompt,
    setMultiPrompt,
    isGeneratingMulti,
    multiProgress,
    styleOptions,
    platformIcons,
    generateMultiPlatformImages,
    toggleMultiPlatform,
  } = s;

  return (
    <>
      <TabsContent value="multi" className="space-y-4 mt-4">
        <div className="space-y-2">
          <Label>Selecciona las redes sociales</Label>
          <div className="flex flex-wrap gap-3">
            {(Object.keys(PLATFORM_FORMATS) as SocialMediaPlatform[]).map((platform) => (
              <div key={platform} className="flex items-center space-x-2">
                <Checkbox
                  id={`multi-${platform}`}
                  checked={multiPlatforms.includes(platform)}
                  onCheckedChange={() => toggleMultiPlatform(platform)}
                />
                <label 
                  htmlFor={`multi-${platform}`}
                  className="flex items-center gap-1 text-sm cursor-pointer"
                >
                  {platformIcons[platform]}
                  {PLATFORM_LABELS[platform]}
                </label>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            Se generará una imagen optimizada para cada red seleccionada ({multiPlatforms.length} redes)
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="multiPrompt">Describe la imagen (se adaptará a cada red)</Label>
          <Textarea
            id="multiPrompt"
            placeholder="Ej: Promoción de nuevo producto con fondo colorido..."
            value={multiPrompt}
            onChange={(e) => setMultiPrompt(e.target.value)}
            className="min-h-[80px]"
          />
        </div>

        <div className="space-y-2">
          <Label>Estilo</Label>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
            {styleOptions.map((option) => {
              const Icon = option.icon;
              return (
                <Card
                  key={option.value}
                  className={`cursor-pointer transition-all p-2 ${
                    style === option.value ? 'ring-2 ring-primary' : ''
                  }`}
                  onClick={() => setStyle(option.value as ImageStyle)}
                >
                  <div className="text-center">
                    <Icon className="h-5 w-5 mx-auto mb-1" />
                    <p className="text-xs">{option.label}</p>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        <Button 
          onClick={generateMultiPlatformImages} 
          disabled={isGeneratingMulti || !multiPrompt.trim() || multiPlatforms.length === 0}
          className="w-full"
          size="lg"
        >
          {isGeneratingMulti ? (
            <>
              <Sparkles className="h-4 w-4 mr-2 animate-spin" />
              Generando {multiProgress.current}/{multiProgress.total}...
            </>
          ) : (
            <>
              <Layers className="h-4 w-4 mr-2" />
              Generar {multiPlatforms.length} Imágenes
            </>
          )}
        </Button>
      </TabsContent>
    </>
  );
};
