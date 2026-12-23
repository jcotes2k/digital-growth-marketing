import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2 } from 'lucide-react';
import type { ContentGenerator } from '@/hooks/use-content-generator';
import { AdaptedContentList } from '@/components/content-generator/AdaptedContentList';
import { SelectedVariantDetail } from '@/components/content-generator/SelectedVariantDetail';
import { VariantGrid } from '@/components/content-generator/VariantGrid';

export const VariantResults = ({ g }: { g: ContentGenerator }) => {
  const { variants, isGenerating } = g;

  return (
    <div className="space-y-6">
      {isGenerating && (
        <Card>
          <CardContent className="min-h-[300px] flex items-center justify-center">
            <div className="text-center">
              <Loader2 className="h-12 w-12 animate-spin mx-auto mb-4 text-primary" />
              <p className="text-lg font-medium">Generando variantes de contenido...</p>
              <p className="text-sm text-muted-foreground mt-2">Esto puede tomar unos segundos</p>
            </div>
          </CardContent>
        </Card>
      )}

      {!isGenerating && variants.length === 0 && (
        <Card>
          <CardContent className="min-h-[300px] flex items-center justify-center">
            <div className="text-center text-muted-foreground">
              <p className="text-lg">Las variantes aparecerán aquí</p>
              <p className="text-sm mt-2">Configura los parámetros y genera contenido</p>
            </div>
          </CardContent>
        </Card>
      )}

      {variants.length > 0 && (
        <>
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">
              {variants.length} Variantes Generadas
            </h2>
            <Badge variant="secondary">
              {variants.filter(v => v.isFavorite).length} favoritas
            </Badge>
          </div>

          <VariantGrid g={g} />

          <SelectedVariantDetail g={g} />

          <AdaptedContentList g={g} />
        </>
      )}
    </div>
  );
};
