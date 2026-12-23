import { Tabs } from '@/components/ui/tabs';
import { useAEOAnalyzer } from '@/hooks/use-aeo-analyzer';
import { AEODetails } from '@/components/aeo-analyzer/AEODetails';
import { AEOInputCard } from '@/components/aeo-analyzer/AEOInputCard';
import { AEOScores } from '@/components/aeo-analyzer/AEOScores';

export const AEOAnalyzer = () => {
  const s = useAEOAnalyzer();
  const {
    analysis,
  } = s;

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      <AEOInputCard s={s} />

      {analysis && (
        <>
          {/* Score Overview */}
          <AEOScores s={s} />

          {/* Detailed Analysis Tabs */}
          <AEODetails s={s} />
        </>
      )}
    </div>
  );
};
