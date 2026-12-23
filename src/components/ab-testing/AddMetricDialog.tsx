import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { type ABTesting } from '@/hooks/use-ab-testing';

export const AddMetricDialog = ({ s }: { s: ABTesting }) => {
  const {
    addMetricOpen,
    setAddMetricOpen,
    selectedContentId,
    setSelectedContentId,
    availableContent,
    metricForm,
    setMetricForm,
    addMetric,
  } = s;

  return (
    <>
      <Dialog open={addMetricOpen} onOpenChange={setAddMetricOpen}>
        <DialogTrigger asChild>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Agregar Métrica
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Agregar Métricas de Rendimiento</DialogTitle>
            <DialogDescription>
              Registra el rendimiento de tu contenido publicado
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Contenido</Label>
              <Select value={selectedContentId} onValueChange={setSelectedContentId}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona el contenido" />
                </SelectTrigger>
                <SelectContent>
                  {availableContent.map(content => (
                    <SelectItem key={content.id} value={content.id}>
                      <div className="flex flex-col">
                        <span className="font-medium">{content.style}</span>
                        <span className="text-xs text-muted-foreground line-clamp-1">
                          {content.content.substring(0, 50)}...
                        </span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Plataforma</Label>
              <Select value={metricForm.platform} onValueChange={(value) => setMetricForm({ ...metricForm, platform: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona la plataforma" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Instagram">Instagram</SelectItem>
                  <SelectItem value="Facebook">Facebook</SelectItem>
                  <SelectItem value="Twitter">Twitter/X</SelectItem>
                  <SelectItem value="LinkedIn">LinkedIn</SelectItem>
                  <SelectItem value="TikTok">TikTok</SelectItem>
                  <SelectItem value="YouTube">YouTube</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Vistas</Label>
                <Input
                  type="number"
                  value={metricForm.views}
                  onChange={(e) => setMetricForm({ ...metricForm, views: parseInt(e.target.value) || 0 })}
                />
              </div>
              <div className="space-y-2">
                <Label>Alcance</Label>
                <Input
                  type="number"
                  value={metricForm.reach}
                  onChange={(e) => setMetricForm({ ...metricForm, reach: parseInt(e.target.value) || 0 })}
                />
              </div>
              <div className="space-y-2">
                <Label>Me gusta</Label>
                <Input
                  type="number"
                  value={metricForm.likes}
                  onChange={(e) => setMetricForm({ ...metricForm, likes: parseInt(e.target.value) || 0 })}
                />
              </div>
              <div className="space-y-2">
                <Label>Comentarios</Label>
                <Input
                  type="number"
                  value={metricForm.comments}
                  onChange={(e) => setMetricForm({ ...metricForm, comments: parseInt(e.target.value) || 0 })}
                />
              </div>
              <div className="space-y-2">
                <Label>Compartidos</Label>
                <Input
                  type="number"
                  value={metricForm.shares}
                  onChange={(e) => setMetricForm({ ...metricForm, shares: parseInt(e.target.value) || 0 })}
                />
              </div>
              <div className="space-y-2">
                <Label>Clics</Label>
                <Input
                  type="number"
                  value={metricForm.clicks}
                  onChange={(e) => setMetricForm({ ...metricForm, clicks: parseInt(e.target.value) || 0 })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Notas (opcional)</Label>
              <Textarea
                value={metricForm.notes}
                onChange={(e) => setMetricForm({ ...metricForm, notes: e.target.value })}
                placeholder="Observaciones sobre el rendimiento..."
              />
            </div>
          </div>

          <Button onClick={addMetric} className="w-full">
            Guardar Métrica
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
};
