import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Loader2, Copy, Download, Calendar as CalendarIcon, Star, Hash, Sparkles, Award, TrendingUp, Eye, Zap, CalendarPlus } from 'lucide-react';
import { getScoreColor, getScoreBadgeVariant, getScoreLabel } from '@/utils/content-scorer';
import { Progress } from '@/components/ui/progress';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import type { ContentGenerator } from '@/hooks/use-content-generator';

export const VariantResults = ({ g }: { g: ContentGenerator }) => {
  const { variants, isGenerating, selectedVariantId, setSelectedVariantId, adaptedContent, adaptingTo, contentScores, form, toggleFavorite, copyVariantToClipboard, downloadVariantAsText, adaptToPlatform, platforms, selectedVariant, openScheduleDialog } = g;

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
                                <TrendingUp className="h-4 w-4 mx-auto mb-1 text-blue-600" />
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
                                <Zap className="h-4 w-4 mx-auto mb-1 text-purple-600" />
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
      )}
    </div>
  );
};
