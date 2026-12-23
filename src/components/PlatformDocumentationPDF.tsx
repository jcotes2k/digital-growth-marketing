import { Button } from '@/components/ui/button';
import { Download, FileText } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

export const PlatformDocumentationPDF = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const generatePDF = async () => {
    setIsGenerating(true);
    
    try {
      const { downloadPlatformDocumentation } = await import('@/lib/platform-documentation-pdf');
      downloadPlatformDocumentation();
      
      toast({
        title: "PDF generado exitosamente",
        description: "La documentación completa ha sido descargada.",
      });
      
    } catch (error) {
      console.error('Error generating PDF:', error);
      toast({
        title: "Error al generar PDF",
        description: "Hubo un problema al crear el documento. Intenta de nuevo.",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="p-6 bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg border">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-primary/20 rounded-lg">
            <FileText className="h-8 w-8 text-primary" />
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-bold mb-2">Documentación de Plataforma</h3>
            <p className="text-muted-foreground mb-4">
              Genera un PDF profesional de ~20 páginas con toda la información de AI Content Lab. 
              Ideal para presentaciones a inversores, clientes potenciales o equipo interno.
            </p>
            <div className="text-sm text-muted-foreground mb-4">
              <strong>Incluye:</strong> Resumen ejecutivo, arquitectura técnica, 18 fases detalladas, 
              agentes IA, planes y precios, programa de afiliados, integraciones, seguridad y roadmap.
            </div>
            <Button 
              onClick={generatePDF} 
              disabled={isGenerating}
              size="lg"
              className="gap-2"
            >
              <Download className="h-5 w-5" />
              {isGenerating ? 'Generando PDF...' : 'Descargar Documentación Completa'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
