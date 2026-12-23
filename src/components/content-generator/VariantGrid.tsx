import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Copy, Download, Star, Hash, Award, TrendingUp, Eye, Zap, CalendarPlus } from 'lucide-react';
import { getScoreColor, getScoreBadgeVariant } from '@/utils/content-scorer';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import type { ContentGenerator } from '@/hooks/use-content-generator';

export const VariantGrid = ({ g }: { g: ContentGenerator }) => {
  const { variants, selectedVariantId, setSelectedVariantId, contentScores, toggleFavorite, copyVariantToClipboard, downloadVariantAsText, openScheduleDialog } = g;

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2">
        {variants.map((variant) => {
          const score = contentScores[variant.id];
          return (
            <Card 
              key={variant.id} 
              className={`cursor-pointer transition-all hover:shadow-lg ${
                selectedVariantId === variant.id ? 'ring-2 ring-primary' : ''
              }`}
              onClick={() => setSelectedVariantId(variant.id)}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg flex items-center gap-2">
                      {variant.style}
                      {variant.isFavorite && (
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      )}
                      {score && (
                        <Badge variant={getScoreBadgeVariant(score.overall)} className="ml-auto">
                          <Award className="h-3 w-3 mr-1" />
                          {score.overall}
                        </Badge>
                      )}
                    </CardTitle>
                    <CardDescription className="mt-1">
                      {variant.bestFor}
                    </CardDescription>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(variant.id);
                    }}
                  >
                    <Star 
                      className={`h-4 w-4 ${
                        variant.isFavorite ? 'fill-yellow-400 text-yellow-400' : ''
                      }`} 
                    />
                  </Button>
                </div>

                {score && (
                  <div className="grid grid-cols-3 gap-2 mt-3">
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <div className="text-center p-2 bg-muted rounded">
                            <TrendingUp className="h-4 w-4 mx-auto mb-1 text-primary" />
                            <div className={`text-xs font-semibold ${getScoreColor(score.seo)}`}>
                              {score.seo}
                            </div>
                            <div className="text-[10px] text-muted-foreground">SEO</div>
                          </div>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p className="text-xs">Optimización para motores de búsqueda</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>

                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <div className="text-center p-2 bg-muted rounded">
                            <Eye className="h-4 w-4 mx-auto mb-1 text-green-600" />
                            <div className={`text-xs font-semibold ${getScoreColor(score.readability)}`}>
                              {score.readability}
                            </div>
                            <div className="text-[10px] text-muted-foreground">Legibilidad</div>
                          </div>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p className="text-xs">Facilidad de lectura y comprensión</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>

                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <div className="text-center p-2 bg-muted rounded">
                            <Zap className="h-4 w-4 mx-auto mb-1 text-gold-strong" />
                            <div className={`text-xs font-semibold ${getScoreColor(score.engagement)}`}>
                              {score.engagement}
                            </div>
                            <div className="text-[10px] text-muted-foreground">Engagement</div>
                          </div>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p className="text-xs">Potencial de interacción y engagement</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                )}
              </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                value={variant.content}
                readOnly
                className="min-h-[150px] resize-none text-sm"
              />

              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>{variant.characterCount} caracteres</span>
                {variant.hashtags.length > 0 && (
                  <span className="flex items-center gap-1">
                    <Hash className="h-3 w-3" />
                    {variant.hashtags.length} hashtags
                  </span>
                )}
              </div>

              {variant.hashtags.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {variant.hashtags.slice(0, 3).map((tag, idx) => (
                    <Badge key={idx} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                  {variant.hashtags.length > 3 && (
                    <Badge variant="secondary" className="text-xs">
                      +{variant.hashtags.length - 3}
                    </Badge>
                  )}
                </div>
              )}

              <div className="flex gap-2">
                <Button
                  onClick={(e) => {
                    e.stopPropagation();
                    copyVariantToClipboard(variant);
                  }}
                  variant="outline"
                  size="sm"
                  className="flex-1"
                >
                  <Copy className="mr-2 h-3 w-3" />
                  Copiar
                </Button>
                <Button
                  onClick={(e) => {
                    e.stopPropagation();
                    downloadVariantAsText(variant);
                  }}
                  variant="outline"
                  size="sm"
                  className="flex-1"
                >
                  <Download className="mr-2 h-3 w-3" />
                  Descargar
                </Button>
                <Button
                  onClick={(e) => {
                    e.stopPropagation();
                    openScheduleDialog(variant);
                  }}
                  variant="default"
                  size="sm"
                  className="flex-1"
                >
                  <CalendarPlus className="mr-2 h-3 w-3" />
                  Programar
                </Button>
              </div>
            </CardContent>
            </Card>
          );
        })}
      </div>
    </>
  );
};
