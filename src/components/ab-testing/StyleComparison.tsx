import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, Eye, Heart, Award } from 'lucide-react';
import { type ABTesting } from '@/hooks/use-ab-testing';

export const StyleComparison = ({ s }: { s: ABTesting }) => {
  const {
    comparisons,
  } = s;

  return (
    <>
      {comparisons.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Comparación de Estilos</CardTitle>
            <CardDescription>
              Rendimiento promedio por tipo de contenido
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {comparisons.map((comp, index) => (
                <div key={comp.style} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {index === 0 && <Award className="h-5 w-5 text-yellow-500" />}
                      <div>
                        <p className="font-medium">{comp.style}</p>
                        <p className="text-xs text-muted-foreground">
                          {comp.totalPosts} publicaciones
                        </p>
                      </div>
                    </div>
                    <Badge variant={index === 0 ? "default" : "secondary"}>
                      {comp.avgEngagement}% engagement
                    </Badge>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-sm">
                    <div className="flex items-center gap-1">
                      <Eye className="h-3 w-3 text-muted-foreground" />
                      <span>{comp.avgViews.toLocaleString()} vistas</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Heart className="h-3 w-3 text-muted-foreground" />
                      <span>{comp.avgLikes.toLocaleString()} likes</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <TrendingUp className="h-3 w-3 text-muted-foreground" />
                      <span>{comp.avgEngagement}% engagement</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </>
  );
};
