import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Copy, Download } from 'lucide-react';
import type { ContentGenerator } from '@/hooks/use-content-generator';

export const AdaptedContentList = ({ g }: { g: ContentGenerator }) => {
  const { adaptedContent, copyVariantToClipboard, downloadVariantAsText, platforms } = g;

  return (
    <>
      {Object.keys(adaptedContent).length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Contenido Adaptado por Plataforma</CardTitle>
            <CardDescription>
              Versiones optimizadas para cada red social
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {Object.entries(adaptedContent).map(([platform, variant]) => {
              const platformInfo = platforms.find(p => p.id === platform);
              return (
                <Card key={platform} className="border-2">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Badge className={platformInfo?.color}>
                          {platformInfo?.name}
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                          {variant.characterCount} / {platformInfo?.chars} caracteres
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => copyVariantToClipboard(variant)}
                        >
                          <Copy className="h-3 w-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => downloadVariantAsText(variant)}
                        >
                          <Download className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Textarea
                      value={variant.content}
                      readOnly
                      className="min-h-[120px] resize-none text-sm"
                    />

                    {variant.hashtags && variant.hashtags.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {variant.hashtags.map((tag, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </CardContent>
        </Card>
      )}
    </>
  );
};
