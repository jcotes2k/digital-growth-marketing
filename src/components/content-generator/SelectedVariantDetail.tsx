import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Loader2, Copy, Download, Calendar as CalendarIcon, Sparkles, Award, TrendingUp, Eye, Zap } from 'lucide-react';
import { getScoreColor, getScoreBadgeVariant, getScoreLabel } from '@/utils/content-scorer';
import { Progress } from '@/components/ui/progress';
import type { ContentGenerator } from '@/hooks/use-content-generator';

export const SelectedVariantDetail = ({ g }: { g: ContentGenerator }) => {
  const { adaptingTo, contentScores, form, copyVariantToClipboard, downloadVariantAsText, adaptToPlatform, platforms, selectedVariant } = g;

  return (
    <>
      {selectedVariant && (
        <Card>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <CardTitle>Vista Detallada - {selectedVariant.style}</CardTitle>
                <CardDescription>
                  {selectedVariant.bestFor}
                </CardDescription>
              </div>
              {contentScores[selectedVariant.id] && (
                <Badge variant={getScoreBadgeVariant(contentScores[selectedVariant.id].overall)} className="text-lg px-4 py-2">
                  <Award className="h-5 w-5 mr-2" />
                  {contentScores[selectedVariant.id].overall} / 100
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {contentScores[selectedVariant.id] && (
              <Card className="bg-muted/50">
                <CardHeader>
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Award className="h-4 w-4" />
                    Análisis de Calidad - {getScoreLabel(contentScores[selectedVariant.id].overall)}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="flex items-center gap-1">
                          <TrendingUp className="h-3 w-3" />
                          SEO
                        </span>
                        <span className={`font-semibold ${getScoreColor(contentScores[selectedVariant.id].seo)}`}>
                          {contentScores[selectedVariant.id].seo}/100
                        </span>
                      </div>
                      <Progress value={contentScores[selectedVariant.id].seo} className="h-2" />
                    </div>

                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="flex items-center gap-1">
                          <Eye className="h-3 w-3" />
                          Legibilidad
                        </span>
                        <span className={`font-semibold ${getScoreColor(contentScores[selectedVariant.id].readability)}`}>
                          {contentScores[selectedVariant.id].readability}/100
                        </span>
                      </div>
                      <Progress value={contentScores[selectedVariant.id].readability} className="h-2" />
                    </div>

                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="flex items-center gap-1">
                          <Zap className="h-3 w-3" />
                          Engagement
                        </span>
                        <span className={`font-semibold ${getScoreColor(contentScores[selectedVariant.id].engagement)}`}>
                          {contentScores[selectedVariant.id].engagement}/100
                        </span>
                      </div>
                      <Progress value={contentScores[selectedVariant.id].engagement} className="h-2" />
                    </div>
                  </div>

                  {contentScores[selectedVariant.id].suggestions.length > 0 && (
                    <div className="mt-4 pt-4 border-t">
                      <p className="text-sm font-medium mb-2">💡 Sugerencias de Mejora:</p>
                      <ul className="space-y-1">
                        {contentScores[selectedVariant.id].suggestions.map((suggestion, idx) => (
                          <li key={idx} className="text-xs text-muted-foreground flex items-start gap-2">
                            <span className="text-primary">•</span>
                            <span>{suggestion}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            <Textarea
              value={selectedVariant.content}
              readOnly
              className="min-h-[200px] resize-none"
            />

            {selectedVariant.hashtags.length > 0 && (
              <div>
                <p className="text-sm font-medium mb-2">Hashtags sugeridos:</p>
                <div className="flex flex-wrap gap-2">
                  {selectedVariant.hashtags.map((tag, idx) => (
                    <Badge key={idx} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            <div className="border-t pt-4">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-sm flex items-center gap-2">
                  <Sparkles className="h-4 w-4" />
                  Adaptar para Plataforma
                </h4>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-5 gap-2 mb-4">
                {platforms.map((platform) => (
                  <Button
                    key={platform.id}
                    variant="outline"
                    size="sm"
                    onClick={() => adaptToPlatform(selectedVariant, platform.id)}
                    disabled={adaptingTo === platform.id}
                    className="w-full"
                  >
                    {adaptingTo === platform.id ? (
                      <Loader2 className="h-3 w-3 animate-spin" />
                    ) : (
                      platform.name
                    )}
                  </Button>
                ))}
              </div>
            </div>

            <div className="flex gap-2">
              <Button
                onClick={() => copyVariantToClipboard(selectedVariant)}
                variant="outline"
                className="flex-1"
              >
                <Copy className="mr-2 h-4 w-4" />
                Copiar
              </Button>
              <Button
                onClick={() => downloadVariantAsText(selectedVariant)}
                variant="outline"
                className="flex-1"
              >
                <Download className="mr-2 h-4 w-4" />
                Descargar
              </Button>
              <Button
                onClick={() => {
                  localStorage.setItem('generatedContent', JSON.stringify({
                    content: selectedVariant.content,
                    contentType: form.getValues('contentType'),
                    topic: form.getValues('topic'),
                    tone: form.getValues('tone'),
                    style: selectedVariant.style
                  }));
                  window.location.hash = 'editorial-calendar';
                  window.location.reload();
                }}
                className="flex-1"
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                Programar
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  );
};
