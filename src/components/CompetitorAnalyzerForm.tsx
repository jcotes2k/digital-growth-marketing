import { useCompetitorAnalyzer } from '@/hooks/use-competitor-analyzer';
import { CompetitorInputCard } from '@/components/competitor-analyzer/CompetitorInputCard';
import { CompetitorResults } from '@/components/competitor-analyzer/CompetitorResults';

export const CompetitorAnalyzerForm = () => {
  const s = useCompetitorAnalyzer();
  const {
    analysis,
  } = s;

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <CompetitorInputCard s={s} />

      {analysis && (
        <div className="space-y-6">
          <CompetitorResults s={s} />
        </div>
      )}
    </div>
  );
};