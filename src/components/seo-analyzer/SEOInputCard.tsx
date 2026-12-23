import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Search, Sparkles } from 'lucide-react';
import { type SEOAnalyzerState } from '@/hooks/use-seo-analyzer';

export const SEOInputCard = ({ s }: { s: SEOAnalyzerState }) => {
  const {
    content,
    setContent,
    url,
    setUrl,
    targetKeyword,
    setTargetKeyword,
    isAnalyzing,
    analyzeContent,
  } = s;

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-6 w-6" />
            Analizador SEO
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>URL del sitio (opcional)</Label>
            <Input
              placeholder="https://ejemplo.com/articulo"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label>Contenido a analizar</Label>
            <Textarea
              placeholder="Pega aquí el contenido de tu página o artículo..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="min-h-[150px]"
            />
          </div>

          <div className="space-y-2">
            <Label>Keyword objetivo</Label>
            <Input
              placeholder="Ej: marketing digital"
              value={targetKeyword}
              onChange={(e) => setTargetKeyword(e.target.value)}
            />
          </div>

          <Button 
            onClick={analyzeContent} 
            disabled={isAnalyzing || (!content.trim() && !url.trim())}
            className="w-full"
            size="lg"
          >
            {isAnalyzing ? (
              <>
                <Sparkles className="h-4 w-4 mr-2 animate-spin" />
                Analizando...
              </>
            ) : (
              <>
                <Search className="h-4 w-4 mr-2" />
                Analizar SEO
              </>
            )}
          </Button>
        </CardContent>
      </Card>
    </>
  );
};
