import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Award } from 'lucide-react';
import { type ABTesting } from '@/hooks/use-ab-testing';

export const TestingInsights = ({ s }: { s: ABTesting }) => {
  const {
    comparisons,
  } = s;

  return (
    <>
      {comparisons.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5" />
              Insights y Recomendaciones
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="bg-green-50 dark:bg-green-950 p-4 rounded-lg">
              <p className="font-medium text-green-900 dark:text-green-100">
                🏆 Mejor estilo: {comparisons[0].style}
              </p>
              <p className="text-sm text-green-700 dark:text-green-300 mt-1">
                Este estilo tiene un engagement promedio de {comparisons[0].avgEngagement}% y
                {' '}{comparisons[0].avgViews.toLocaleString()} vistas por publicación.
              </p>
            </div>

            {comparisons.length > 1 && (
              <div className="bg-primary/10 dark:bg-ink p-4 rounded-lg">
                <p className="font-medium text-foreground dark:text-primary-foreground">
                  💡 Oportunidad de mejora
                </p>
                <p className="text-sm text-primary dark:text-primary mt-1">
                  Considera usar más contenido del tipo "{comparisons[0].style}" ya que genera
                  {' '}{((comparisons[0].avgEngagement / comparisons[comparisons.length - 1].avgEngagement - 1) * 100).toFixed(0)}%
                  más engagement que "{comparisons[comparisons.length - 1].style}".
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </>
  );
};
