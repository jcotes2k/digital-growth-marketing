import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { CheckCircle2, XCircle, AlertTriangle, MessageSquare, Zap, Brain, Target, Lightbulb, Copy } from 'lucide-react';
import { type AEOAnalyzerState } from '@/hooks/use-aeo-analyzer';

export const AEODetails = ({ s }: { s: AEOAnalyzerState }) => {
  const {
    analysis,
    copyToClipboard,
    getPriorityColor,
  } = s;

  return (
    <>
      <Card>
        <CardContent className="pt-6">
          <Tabs defaultValue="structure">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="structure" className="flex items-center gap-1">
                <Target className="h-4 w-4" />
                <span className="hidden sm:inline">Estructura</span>
              </TabsTrigger>
              <TabsTrigger value="questions" className="flex items-center gap-1">
                <MessageSquare className="h-4 w-4" />
                <span className="hidden sm:inline">Preguntas</span>
              </TabsTrigger>
              <TabsTrigger value="snippets" className="flex items-center gap-1">
                <Zap className="h-4 w-4" />
                <span className="hidden sm:inline">Snippets</span>
              </TabsTrigger>
              <TabsTrigger value="entities" className="flex items-center gap-1">
                <Brain className="h-4 w-4" />
                <span className="hidden sm:inline">Entidades</span>
              </TabsTrigger>
              <TabsTrigger value="actions" className="flex items-center gap-1">
                <Lightbulb className="h-4 w-4" />
                <span className="hidden sm:inline">Acciones</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="structure" className="mt-4 space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                <Card className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    {analysis.structureAnalysis.hasDirectAnswers ? (
                      <CheckCircle2 className="h-5 w-5 text-green-500" />
                    ) : (
                      <XCircle className="h-5 w-5 text-red-500" />
                    )}
                    <span className="font-medium">Respuestas Directas</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    El contenido incluye respuestas claras y concisas a preguntas comunes
                  </p>
                </Card>
                <Card className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    {analysis.structureAnalysis.hasClearStructure ? (
                      <CheckCircle2 className="h-5 w-5 text-green-500" />
                    ) : (
                      <XCircle className="h-5 w-5 text-red-500" />
                    )}
                    <span className="font-medium">Estructura Clara</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Usa encabezados, listas y párrafos bien organizados
                  </p>
                </Card>
                <Card className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    {analysis.structureAnalysis.hasFactualClaims ? (
                      <CheckCircle2 className="h-5 w-5 text-green-500" />
                    ) : (
                      <XCircle className="h-5 w-5 text-red-500" />
                    )}
                    <span className="font-medium">Datos Factuales</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Incluye datos, estadísticas y hechos verificables
                  </p>
                </Card>
              </div>

              {analysis.structureAnalysis.suggestions.length > 0 && (
                <Card>
                  <CardHeader className="py-3">
                    <CardTitle className="text-sm">Sugerencias de Mejora</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {analysis.structureAnalysis.suggestions.map((s, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm">
                          <AlertTriangle className="h-4 w-4 text-yellow-500 shrink-0 mt-0.5" />
                          {s}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="questions" className="mt-4 space-y-4">
              <Card>
                <CardHeader className="py-3">
                  <CardTitle className="text-sm">Preguntas que tu contenido responde</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {analysis.questionOptimization.targetQuestions.map((q, i) => (
                      <div key={i} className="flex items-center justify-between p-2 bg-green-500/10 rounded-lg">
                        <span className="text-sm">{q}</span>
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="py-3">
                  <CardTitle className="text-sm">Preguntas que deberías incluir</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {analysis.questionOptimization.missingQuestions.map((q, i) => (
                      <div key={i} className="flex items-center justify-between p-2 bg-red-500/10 rounded-lg">
                        <span className="text-sm">{q}</span>
                        <Button variant="ghost" size="sm" onClick={() => copyToClipboard(q)}>
                          <Copy className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="snippets" className="mt-4">
              <ScrollArea className="h-[400px]">
                <div className="space-y-4">
                  {analysis.snippetOptimization.potentialSnippets.map((snippet, i) => (
                    <Card key={i}>
                      <CardHeader className="py-3">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-sm">{snippet.question}</CardTitle>
                          <Badge variant="secondary">{snippet.type}</Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="bg-muted p-3 rounded-lg">
                          <p className="text-sm">{snippet.content}</p>
                        </div>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="mt-2"
                          onClick={() => copyToClipboard(snippet.content)}
                        >
                          <Copy className="h-4 w-4 mr-1" />
                          Copiar
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="entities" className="mt-4 space-y-4">
              <Card>
                <CardHeader className="py-3">
                  <CardTitle className="text-sm">Entidades Detectadas</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {analysis.entityOptimization.entities.map((entity, i) => (
                      <Badge 
                        key={i} 
                        variant="secondary"
                        className="flex items-center gap-1"
                      >
                        <span>{entity.name}</span>
                        <span className="text-xs opacity-60">({entity.type})</span>
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="py-3">
                  <CardTitle className="text-sm">Entidades Sugeridas</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {analysis.entityOptimization.missingEntities.map((entity, i) => (
                      <Badge key={i} variant="outline">{entity}</Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="py-3">
                  <CardTitle className="text-sm">Keywords para Búsqueda por Voz</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {analysis.voiceSearchOptimization.conversationalKeywords.map((kw, i) => (
                      <Badge key={i} variant="default">{kw}</Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="actions" className="mt-4">
              <ScrollArea className="h-[400px]">
                <div className="space-y-3">
                  {analysis.recommendations.map((rec, i) => (
                    <Card key={i} className="p-4">
                      <div className="flex items-start gap-3">
                        <Badge className={`${getPriorityColor(rec.priority)} shrink-0`}>
                          {rec.priority === 'high' ? 'Alta' : rec.priority === 'medium' ? 'Media' : 'Baja'}
                        </Badge>
                        <div className="flex-1">
                          <p className="font-medium text-sm">{rec.action}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Impacto: {rec.impact}
                          </p>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </ScrollArea>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </>
  );
};
