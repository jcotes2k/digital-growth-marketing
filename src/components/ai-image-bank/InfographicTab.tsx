import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { TabsContent } from '@/components/ui/tabs';
import { Sparkles, Plus, Minus, BarChart3 } from 'lucide-react';
import { INFOGRAPHIC_STYLES } from '@/types/ai-image';
import { type AIImageBank } from '@/hooks/use-ai-image-bank';

export const InfographicTab = ({ s }: { s: AIImageBank }) => {
  const {
    infographicTitle,
    setInfographicTitle,
    infographicPoints,
    infographicStyle,
    setInfographicStyle,
    infographicOrientation,
    setInfographicOrientation,
    isGeneratingInfographic,
    generateInfographic,
    addInfographicPoint,
    removeInfographicPoint,
    updateInfographicPoint,
  } = s;

  return (
    <>
      <TabsContent value="infographic" className="space-y-4 mt-4">
        <div className="space-y-2">
          <Label htmlFor="infographicTitle">Título de la Infografía</Label>
          <Input
            id="infographicTitle"
            placeholder="Ej: 5 Beneficios del Marketing Digital"
            value={infographicTitle}
            onChange={(e) => setInfographicTitle(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label>Puntos Clave (2-6)</Label>
            <Button
              variant="outline"
              size="sm"
              onClick={addInfographicPoint}
              disabled={infographicPoints.length >= 6}
            >
              <Plus className="h-4 w-4 mr-1" />
              Agregar
            </Button>
          </div>
          <div className="space-y-2">
            {infographicPoints.map((point, index) => (
              <div key={index} className="flex gap-2">
                <div className="flex items-center justify-center w-6 h-10 bg-muted rounded text-sm font-medium">
                  {index + 1}
                </div>
                <Input
                  placeholder={`Punto ${index + 1}...`}
                  value={point}
                  onChange={(e) => updateInfographicPoint(index, e.target.value)}
                />
                {infographicPoints.length > 2 && (
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeInfographicPoint(index)}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Estilo Visual</Label>
            <div className="grid grid-cols-2 gap-2">
              {INFOGRAPHIC_STYLES.map((s) => (
                <Card
                  key={s.value}
                  className={`cursor-pointer transition-all p-2 ${
                    infographicStyle === s.value ? 'ring-2 ring-primary' : ''
                  }`}
                  onClick={() => setInfographicStyle(s.value)}
                >
                  <p className="font-medium text-sm">{s.label}</p>
                  <p className="text-xs text-muted-foreground">{s.desc}</p>
                </Card>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Orientación</Label>
            <div className="grid grid-cols-2 gap-2">
              <Card
                className={`cursor-pointer transition-all p-3 ${
                  infographicOrientation === 'vertical' ? 'ring-2 ring-primary' : ''
                }`}
                onClick={() => setInfographicOrientation('vertical')}
              >
                <div className="text-center">
                  <div className="w-6 h-10 bg-muted mx-auto mb-1 rounded" />
                  <p className="text-sm">Vertical</p>
                  <p className="text-xs text-muted-foreground">Stories/Pins</p>
                </div>
              </Card>
              <Card
                className={`cursor-pointer transition-all p-3 ${
                  infographicOrientation === 'horizontal' ? 'ring-2 ring-primary' : ''
                }`}
                onClick={() => setInfographicOrientation('horizontal')}
              >
                <div className="text-center">
                  <div className="w-10 h-6 bg-muted mx-auto mb-1 rounded" />
                  <p className="text-sm">Horizontal</p>
                  <p className="text-xs text-muted-foreground">Posts</p>
                </div>
              </Card>
            </div>
          </div>
        </div>

        <Button 
          onClick={generateInfographic} 
          disabled={isGeneratingInfographic || !infographicTitle.trim() || infographicPoints.filter(p => p.trim()).length < 2}
          className="w-full"
          size="lg"
        >
          {isGeneratingInfographic ? (
            <>
              <Sparkles className="h-4 w-4 mr-2 animate-spin" />
              Generando infografía...
            </>
          ) : (
            <>
              <BarChart3 className="h-4 w-4 mr-2" />
              Generar Infografía
            </>
          )}
        </Button>
      </TabsContent>
    </>
  );
};
