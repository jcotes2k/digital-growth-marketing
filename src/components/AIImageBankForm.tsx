import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog } from '@/components/ui/dialog';
import { Image, Sparkles, Instagram, BarChart3, Layers } from 'lucide-react';
import { useAIImageBank } from '@/hooks/use-ai-image-bank';
import { EditImageDialog } from '@/components/ai-image-bank/EditImageDialog';
import { ImageGallery } from '@/components/ai-image-bank/ImageGallery';
import { InfographicTab } from '@/components/ai-image-bank/InfographicTab';
import { MultiPlatformTab } from '@/components/ai-image-bank/MultiPlatformTab';
import { PlatformImageTab } from '@/components/ai-image-bank/PlatformImageTab';
import { SimpleImageTab } from '@/components/ai-image-bank/SimpleImageTab';

export const AIImageBankForm = () => {
  const s = useAIImageBank();
  const {
    images,
  } = s;

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* Main Tabs */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-6 w-6" />
            Banco de Imágenes con IA
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="simple" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="simple" className="flex items-center gap-2">
                <Image className="h-4 w-4" />
                <span className="hidden sm:inline">Simple</span>
              </TabsTrigger>
              <TabsTrigger value="platform" className="flex items-center gap-2">
                <Instagram className="h-4 w-4" />
                <span className="hidden sm:inline">Por Red</span>
              </TabsTrigger>
              <TabsTrigger value="multi" className="flex items-center gap-2">
                <Layers className="h-4 w-4" />
                <span className="hidden sm:inline">Multi-Red</span>
              </TabsTrigger>
              <TabsTrigger value="infographic" className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4" />
                <span className="hidden sm:inline">Infografía</span>
              </TabsTrigger>
            </TabsList>

            {/* Simple Generation Tab */}
            <SimpleImageTab s={s} />

            {/* Platform-Specific Tab */}
            <PlatformImageTab s={s} />

            {/* Multi-Platform Tab */}
            <MultiPlatformTab s={s} />

            {/* Infographic Tab */}
            <InfographicTab s={s} />
          </Tabs>
        </CardContent>
      </Card>

      {/* Image Gallery */}
      <ImageGallery s={s} />

      {images.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <Image className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-lg font-semibold mb-2">No hay imágenes generadas</h3>
            <p className="text-muted-foreground">
              Crea tu primera imagen usando las opciones de arriba
            </p>
          </CardContent>
        </Card>
      )}

      {/* Edit Dialog */}
      <EditImageDialog s={s} />
    </div>
  );
};
