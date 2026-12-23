import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Image, Download, Copy, Trash2, Pencil } from 'lucide-react';
import { PLATFORM_LABELS } from '@/types/ai-image';
import { type AIImageBank } from '@/hooks/use-ai-image-bank';

export const ImageGallery = ({ s }: { s: AIImageBank }) => {
  const {
    images,
    setEditingImage,
    setEditPrompt,
    platformIcons,
    downloadImage,
    copyImageUrl,
    deleteImage,
  } = s;

  return (
    <>
      {images.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Image className="h-5 w-5" />
                Galería ({images.length})
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[600px]">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {images.map((image) => (
                  <Card key={image.id} className="overflow-hidden">
                    <div className="relative group">
                      <img
                        src={image.imageUrl}
                        alt={image.prompt}
                        className="w-full h-48 object-cover"
                      />
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                        <Button
                          variant="secondary"
                          size="icon"
                          onClick={() => {
                            setEditingImage(image);
                            setEditPrompt('');
                          }}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button variant="secondary" size="icon" onClick={() => downloadImage(image)}>
                          <Download className="h-4 w-4" />
                        </Button>
                        <Button variant="secondary" size="icon" onClick={() => copyImageUrl(image.imageUrl)}>
                          <Copy className="h-4 w-4" />
                        </Button>
                        <Button variant="destructive" size="icon" onClick={() => deleteImage(image.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <CardContent className="p-3">
                      <div className="flex flex-wrap items-center gap-1 mb-2">
                        {image.platform && (
                          <Badge variant="default" className="text-xs">
                            {platformIcons[image.platform]} {PLATFORM_LABELS[image.platform]}
                          </Badge>
                        )}
                        {image.style && <Badge variant="secondary" className="text-xs">{image.style}</Badge>}
                        {image.isInfographic && <Badge variant="outline" className="text-xs">Infografía</Badge>}
                        {image.width && image.height && (
                          <Badge variant="outline" className="text-xs">{image.width}×{image.height}</Badge>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground line-clamp-2">{image.prompt}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      )}
    </>
  );
};
