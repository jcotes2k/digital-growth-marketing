import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { CheckCircle2, XCircle, FileText, Link2, Type, BarChart3, Lightbulb } from 'lucide-react';
import { type SEOAnalyzerState } from '@/hooks/use-seo-analyzer';

export const SEODetails = ({ s }: { s: SEOAnalyzerState }) => {
  const {
    content,
    analysis,
    getScoreBg,
    getIssueIcon,
  } = s;

  return (
    <>
      <Card>
        <CardContent className="pt-6">
          <Tabs defaultValue="content">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="content" className="flex items-center gap-1">
                <FileText className="h-4 w-4" />
                <span className="hidden sm:inline">Contenido</span>
              </TabsTrigger>
              <TabsTrigger value="technical" className="flex items-center gap-1">
                <Link2 className="h-4 w-4" />
                <span className="hidden sm:inline">Técnico</span>
              </TabsTrigger>
              <TabsTrigger value="keywords" className="flex items-center gap-1">
                <Type className="h-4 w-4" />
                <span className="hidden sm:inline">Keywords</span>
              </TabsTrigger>
              <TabsTrigger value="competitors" className="flex items-center gap-1">
                <BarChart3 className="h-4 w-4" />
                <span className="hidden sm:inline">Competencia</span>
              </TabsTrigger>
              <TabsTrigger value="recommendations" className="flex items-center gap-1">
                <Lightbulb className="h-4 w-4" />
                <span className="hidden sm:inline">Mejoras</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="content" className="mt-4 space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader className="py-3">
                    <CardTitle className="text-sm flex items-center justify-between">
                      <span>Análisis del Título</span>
                      <Badge className={getScoreBg(analysis.titleAnalysis.score)}>
                        {analysis.titleAnalysis.score}%
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Longitud</span>
                      <Badge variant={analysis.titleAnalysis.length >= 50 && analysis.titleAnalysis.length <= 60 ? "default" : "secondary"}>
                        {analysis.titleAnalysis.length} caracteres
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Contiene keyword</span>
                      {analysis.titleAnalysis.hasKeyword ? (
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                      ) : (
                        <XCircle className="h-4 w-4 text-red-500" />
                      )}
                    </div>
                    {analysis.titleAnalysis.suggestions.length > 0 && (
                      <div className="mt-2 pt-2 border-t">
                        <p className="text-xs text-muted-foreground mb-1">Sugerencias:</p>
                        <ul className="text-xs space-y-1">
                          {analysis.titleAnalysis.suggestions.map((s, i) => (
                            <li key={i} className="flex items-start gap-1">
                              <span className="text-yellow-500">•</span> {s}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="py-3">
                    <CardTitle className="text-sm flex items-center justify-between">
                      <span>Meta Description</span>
                      <Badge className={getScoreBg(analysis.metaAnalysis.score)}>
                        {analysis.metaAnalysis.score}%
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Longitud</span>
                      <Badge variant={analysis.metaAnalysis.length >= 120 && analysis.metaAnalysis.length <= 160 ? "default" : "secondary"}>
                        {analysis.metaAnalysis.length} caracteres
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Contiene keyword</span>
                      {analysis.metaAnalysis.hasKeyword ? (
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                      ) : (
                        <XCircle className="h-4 w-4 text-red-500" />
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader className="py-3">
                  <CardTitle className="text-sm flex items-center justify-between">
                    <span>Análisis del Contenido</span>
                    <Badge className={getScoreBg(analysis.contentAnalysis.score)}>
                      {analysis.contentAnalysis.score}%
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center p-3 bg-muted rounded-lg">
                      <div className="text-2xl font-bold">{analysis.contentAnalysis.wordCount}</div>
                      <div className="text-xs text-muted-foreground">Palabras</div>
                    </div>
                    <div className="text-center p-3 bg-muted rounded-lg">
                      <div className="text-2xl font-bold">{analysis.contentAnalysis.keywordDensity}%</div>
                      <div className="text-xs text-muted-foreground">Densidad Keyword</div>
                    </div>
                    <div className="text-center p-3 bg-muted rounded-lg">
                      <div className="text-2xl font-bold">{analysis.contentAnalysis.readabilityScore}</div>
                      <div className="text-xs text-muted-foreground">Legibilidad</div>
                    </div>
                    <div className="text-center p-3 bg-muted rounded-lg">
                      <div className="text-2xl font-bold">{analysis.contentAnalysis.headingsCount}</div>
                      <div className="text-xs text-muted-foreground">Encabezados</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="technical" className="mt-4">
              <ScrollArea className="h-[300px]">
                <div className="space-y-2">
                  {analysis.technicalSEO.issues.map((issue, index) => (
                    <Card key={index} className="p-3">
                      <div className="flex items-start gap-3">
                        {getIssueIcon(issue.type)}
                        <p className="text-sm">{issue.message}</p>
                      </div>
                    </Card>
                  ))}
                  {analysis.technicalSEO.issues.length === 0 && (
                    <div className="text-center py-8 text-muted-foreground">
                      <CheckCircle2 className="h-12 w-12 mx-auto mb-2 text-green-500" />
                      <p>No se encontraron problemas técnicos</p>
                    </div>
                  )}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="keywords" className="mt-4 space-y-4">
              <Card>
                <CardHeader className="py-3">
                  <CardTitle className="text-sm">Keyword Principal</CardTitle>
                </CardHeader>
                <CardContent>
                  <Badge className="text-lg px-4 py-2">{analysis.keywords.primary}</Badge>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="py-3">
                  <CardTitle className="text-sm">Keywords Secundarias</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {analysis.keywords.secondary.map((kw, i) => (
                      <Badge key={i} variant="secondary">{kw}</Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="py-3">
                  <CardTitle className="text-sm">LSI Keywords (Relacionadas)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {analysis.keywords.lsiKeywords.map((kw, i) => (
                      <Badge key={i} variant="outline">{kw}</Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="competitors" className="mt-4">
              <div className="grid md:grid-cols-3 gap-4">
                <Card>
                  <CardContent className="pt-6 text-center">
                    <div className="text-3xl font-bold">{analysis.competitors.averageWordCount}</div>
                    <p className="text-sm text-muted-foreground">Promedio competencia</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6 text-center">
                    <div className="text-3xl font-bold text-primary">{analysis.competitors.suggestedWordCount}</div>
                    <p className="text-sm text-muted-foreground">Palabras sugeridas</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6">
                    <p className="text-sm font-medium mb-2">Top Keywords</p>
                    <div className="flex flex-wrap gap-1">
                      {analysis.competitors.topKeywords.map((kw, i) => (
                        <Badge key={i} variant="secondary" className="text-xs">{kw}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="recommendations" className="mt-4">
              <ScrollArea className="h-[300px]">
                <div className="space-y-3">
                  {analysis.recommendations.map((rec, index) => (
                    <Card key={index} className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-sm font-medium shrink-0">
                          {index + 1}
                        </div>
                        <p className="text-sm">{rec}</p>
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
