import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { type SEOAnalyzerState } from '@/hooks/use-seo-analyzer';

export const SEOScoreCard = ({ s }: { s: SEOAnalyzerState }) => {
  const {
    analysis,
    getScoreColor,
  } = s;

  return (
    <>
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-center gap-8">
            <div className="text-center">
              <div className={`text-6xl font-bold ${getScoreColor(analysis.overallScore)}`}>
                {analysis.overallScore}
              </div>
              <p className="text-muted-foreground mt-2">Puntuación SEO</p>
            </div>
            <div className="flex-1 max-w-md">
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span>Título</span>
                  <span className={getScoreColor(analysis.titleAnalysis.score)}>{analysis.titleAnalysis.score}%</span>
                </div>
                <Progress value={analysis.titleAnalysis.score} className="h-2" />

                <div className="flex items-center justify-between text-sm">
                  <span>Meta Description</span>
                  <span className={getScoreColor(analysis.metaAnalysis.score)}>{analysis.metaAnalysis.score}%</span>
                </div>
                <Progress value={analysis.metaAnalysis.score} className="h-2" />

                <div className="flex items-center justify-between text-sm">
                  <span>Contenido</span>
                  <span className={getScoreColor(analysis.contentAnalysis.score)}>{analysis.contentAnalysis.score}%</span>
                </div>
                <Progress value={analysis.contentAnalysis.score} className="h-2" />

                <div className="flex items-center justify-between text-sm">
                  <span>SEO Técnico</span>
                  <span className={getScoreColor(analysis.technicalSEO.score)}>{analysis.technicalSEO.score}%</span>
                </div>
                <Progress value={analysis.technicalSEO.score} className="h-2" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  );
};
