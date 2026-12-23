import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { ChevronLeft, ChevronRight, Users, Eye } from 'lucide-react';
import { DocumentUploadButton } from '@/components/DocumentUploadButton';
import { tabs, type BuyerPersonaFormState } from '@/hooks/use-buyer-persona-form';

export const PersonaHeader = ({ s }: { s: BuyerPersonaFormState }) => {
  const {
    setStep,
    collection,
    handlePersonaNavigation,
    currentTabIndex,
    progress,
  } = s;
  const currentPersona = s.collection.personas[s.collection.currentPersonaIndex];
  const isCurrentPersonaComplete = s.collection.completed[s.collection.currentPersonaIndex];

  return (
    <>
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-4xl font-bold">Generador de Buyer Persona</h1>
            <div className="flex items-center gap-2 mt-2">
              <Badge variant="secondary">
                <Users className="w-4 h-4 mr-1" />
                Persona {collection.currentPersonaIndex + 1} de {collection.totalPersonas}
              </Badge>
              {isCurrentPersonaComplete && (
                <Badge variant="default">Completado</Badge>
              )}
            </div>
          </div>

          <div className="flex gap-2">
            <DocumentUploadButton documentType="buyer-persona" label="Subir Persona" />
            <Button
              variant="outline"
              onClick={() => handlePersonaNavigation('prev')}
              disabled={collection.currentPersonaIndex === 0}
              size="sm"
            >
              <ChevronLeft className="w-4 h-4 mr-1" />
              Persona Anterior
            </Button>

            {collection.currentPersonaIndex < collection.totalPersonas - 1 && (
              <Button
                variant="outline"
                onClick={() => handlePersonaNavigation('next')}
                size="sm"
              >
                Persona Siguiente
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            )}

            <Button
              variant="outline"
              onClick={() => setStep('preview-all')}
              size="sm"
            >
              <Eye className="w-4 h-4 mr-1" />
              Ver Todas
            </Button>
          </div>
        </div>

        <p className="text-xl text-muted-foreground mb-6">
          {currentPersona?.personaName || `Buyer Persona ${collection.currentPersonaIndex + 1}`}
        </p>

        <div className="max-w-md mx-auto">
          <Progress value={progress} className="h-2" />
          <p className="text-sm text-muted-foreground mt-2">
            Paso {currentTabIndex + 1} de {tabs.length}
          </p>
        </div>
      </div>
    </>
  );
};
