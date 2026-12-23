import { Card } from '@/components/ui/card';
import { useSEOAnalyzer } from '@/hooks/use-seo-analyzer';
import { SEODetails } from '@/components/seo-analyzer/SEODetails';
import { SEOInputCard } from '@/components/seo-analyzer/SEOInputCard';
import { SEOScoreCard } from '@/components/seo-analyzer/SEOScoreCard';

export const SEOAnalyzer = () => {
  const s = useSEOAnalyzer();
  const {
    analysis,
  } = s;

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      <SEOInputCard s={s} />

      {analysis && (
        <>
          {/* Overall Score Card */}
          <SEOScoreCard s={s} />

          {/* Detailed Analysis */}
          <SEODetails s={s} />
        </>
      )}
    </div>
  );
};
