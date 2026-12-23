import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { type AEOAnalyzerState } from '@/hooks/use-aeo-analyzer';

export const AEOScores = ({ s }: { s: AEOAnalyzerState }) => {
  const {
    analysis,
    getScoreColor,
  } = s;

  return (
    <>
      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className={`text-5xl font-bold ${getScoreColor(analysis.overallScore)}`}>
                {analysis.overallScore}
              </div>
              <p className="text-muted-foreground mt-2">Puntuación AEO General</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className={`text-5xl font-bold ${getScoreColor(analysis.aiReadinessScore)}`}>
                {analysis.aiReadinessScore}
              </div>
              <p className="text-muted-foreground mt-2">Preparación para IA</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Score Breakdown */}
      <Card>
        <CardContent className="pt-6">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-32 text-sm">Estructura</div>
              <Progress value={analysis.structureAnalysis.score} className="flex-1" />
              <span className={`w-12 text-right ${getScoreColor(analysis.structureAnalysis.score)}`}>
                {analysis.structureAnalysis.score}%
              </span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-32 text-sm">Preguntas</div>
              <Progress value={analysis.questionOptimization.score} className="flex-1" />
              <span className={`w-12 text-right ${getScoreColor(analysis.questionOptimization.score)}`}>
                {analysis.questionOptimization.score}%
              </span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-32 text-sm">Calidad</div>
              <Progress value={analysis.contentQuality.score} className="flex-1" />
              <span className={`w-12 text-right ${getScoreColor(analysis.contentQuality.score)}`}>
                {analysis.contentQuality.score}%
              </span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-32 text-sm">Snippets</div>
              <Progress value={analysis.snippetOptimization.score} className="flex-1" />
              <span className={`w-12 text-right ${getScoreColor(analysis.snippetOptimization.score)}`}>
                {analysis.snippetOptimization.score}%
              </span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-32 text-sm">Voz/Búsqueda</div>
              <Progress value={analysis.voiceSearchOptimization.score} className="flex-1" />
              <span className={`w-12 text-right ${getScoreColor(analysis.voiceSearchOptimization.score)}`}>
                {analysis.voiceSearchOptimization.score}%
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  );
};
