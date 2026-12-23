import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Sparkles, Pencil } from 'lucide-react';
import { type AIImageBank } from '@/hooks/use-ai-image-bank';

export const EditImageDialog = ({ s }: { s: AIImageBank }) => {
  const {
    editingImage,
    setEditingImage,
    editPrompt,
    setEditPrompt,
    isEditing,
    editImage,
    editExamples,
  } = s;

  return (
    <>
      <Dialog open={!!editingImage} onOpenChange={(open) => !open && setEditingImage(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Pencil className="h-5 w-5" />
              Editar Imagen
            </DialogTitle>
          </DialogHeader>

          {editingImage && (
            <div className="space-y-4">
              <div className="rounded-lg overflow-hidden border">
                <img
                  src={editingImage.imageUrl}
                  alt={editingImage.prompt}
                  className="w-full h-48 object-contain bg-muted"
                />
              </div>

              <div className="space-y-2">
                <Label>¿Cómo quieres modificar esta imagen?</Label>
                <Textarea
                  placeholder="Ej: Hazlo más colorido, añade un atardecer..."
                  value={editPrompt}
                  onChange={(e) => setEditPrompt(e.target.value)}
                  className="min-h-[60px]"
                />
                <div className="flex flex-wrap gap-2">
                  {editExamples.map((example, i) => (
                    <Badge 
                      key={i} 
                      variant="outline" 
                      className="cursor-pointer hover:bg-secondary"
                      onClick={() => setEditPrompt(example)}
                    >
                      {example}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setEditingImage(null)} disabled={isEditing}>
              Cancelar
            </Button>
            <Button onClick={editImage} disabled={isEditing || !editPrompt.trim()}>
              {isEditing ? (
                <>
                  <Sparkles className="h-4 w-4 mr-2 animate-spin" />
                  Editando...
                </>
              ) : (
                <>
                  <Pencil className="h-4 w-4 mr-2" />
                  Aplicar
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};
