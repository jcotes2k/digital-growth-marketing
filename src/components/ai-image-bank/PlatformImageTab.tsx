import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { TabsContent } from '@/components/ui/tabs';
import { Sparkles } from 'lucide-react';
import { ImageStyle, SocialMediaPlatform, PLATFORM_FORMATS, PLATFORM_LABELS } from '@/types/ai-image';
import { type AIImageBank } from '@/hooks/use-ai-image-bank';

export const PlatformImageTab = ({ s }: { s: AIImageBank }) => {
  const {
    style,
    setStyle,
    isGenerating,
    selectedPlatform,
    setSelectedPlatform,
    selectedFormat,
    setSelectedFormat,
    platformPrompt,
    setPlatformPrompt,
    styleOptions,
    platformIcons,
    generatePlatformImage,
  } = s;

  return (
    <>
      <TabsContent value="platform" className="space-y-4 mt-4">
        <div className="space-y-2">
          <Label>Plataforma</Label>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(PLATFORM_FORMATS) as SocialMediaPlatform[]).map((platform) => (
              <Button
                key={platform}
                variant={selectedPlatform === platform ? "default" : "outline"}
                size="sm"
                onClick={() => {
                  setSelectedPlatform(platform);
                  setSelectedFormat(PLATFORM_FORMATS[platform][0]);
                }}
                className="flex items-center gap-2"
              >
                {platformIcons[platform]}
                {PLATFORM_LABELS[platform]}
              </Button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <Label>Formato</Label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {PLATFORM_FORMATS[selectedPlatform].map((format) => (
              <Card
                key={`${format.platform}-${format.formatType}`}
                className={`cursor-pointer transition-all p-3 ${
                  selectedFormat.formatType === format.formatType ? 'ring-2 ring-primary' : ''
                }`}
                onClick={() => setSelectedFormat(format)}
              >
                <div className="text-center">
                  <p className="font-medium text-sm">{format.label}</p>
                  <p className="text-xs text-muted-foreground">{format.width}×{format.height}</p>
                  <p className="text-xs text-muted-foreground">{format.aspectRatio}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="platformPrompt">Describe la imagen</Label>
          <Textarea
            id="platformPrompt"
            placeholder={`Describe la imagen para ${PLATFORM_LABELS[selectedPlatform]}...`}
            value={platformPrompt}
            onChange={(e) => setPlatformPrompt(e.target.value)}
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
          onClick={generatePlatformImage} 
          disabled={isGenerating || !platformPrompt.trim()}
          className="w-full"
          size="lg"
        >
          {isGenerating ? (
            <>
              <Sparkles className="h-4 w-4 mr-2 animate-spin" />
              Generando para {PLATFORM_LABELS[selectedPlatform]}...
            </>
          ) : (
            <>
              {platformIcons[selectedPlatform]}
              <span className="ml-2">Generar para {PLATFORM_LABELS[selectedPlatform]}</span>
            </>
          )}
        </Button>
      </TabsContent>
    </>
  );
};
