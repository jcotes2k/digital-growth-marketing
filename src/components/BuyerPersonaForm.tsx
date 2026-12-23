import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BuyerPersonaPreview } from '@/components/BuyerPersonaPreview';
import { PersonaCountSelector } from '@/components/buyer-persona/PersonaCountSelector';
import { BuyerPersona } from '@/types/buyer-persona';
import { CompanyInfoForm } from '@/components/CompanyInfoForm';
import { Sparkles, Library, Upload } from 'lucide-react';
import { DocumentUploadButton } from '@/components/DocumentUploadButton';
import { ArchetypeLibrary } from '@/components/ArchetypeLibrary';
import { AIPersonaAssistant } from '@/components/AIPersonaAssistant';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { useBuyerPersonaForm } from '@/hooks/use-buyer-persona-form';
import { PersonaFormBody } from '@/components/buyer-persona/PersonaFormBody';
import { PersonaHeader } from '@/components/buyer-persona/PersonaHeader';

export const BuyerPersonaForm = () => {
  const s = useBuyerPersonaForm();
  const {
    step,
    setStep,
    companyInfo,
    showArchetypes,
    setShowArchetypes,
    showAIAssistant,
    setShowAIAssistant,
    collection,
    setCollection,
    form,
    handleCompanyInfoSubmit,
    handleCountSelected,
    onNext,
  } = s;

  if (step === 'company-info') {
    return <CompanyInfoForm onNext={handleCompanyInfoSubmit} />;
  }

  const handleArchetypeSelected = (archetype: Partial<BuyerPersona>) => {
    // Crear una persona con el arquetipo seleccionado
    const personaWithArchetype = {
      ...form.getValues(),
      ...archetype
    };
    
    // Inicializar colección con 1 persona basada en arquetipo
    setCollection({
      totalPersonas: 1,
      currentPersonaIndex: 0,
      personas: [personaWithArchetype as BuyerPersona],
      completed: [false]
    });
    
    form.reset(personaWithArchetype);
    setStep('create-personas');
    setShowArchetypes(false);
  };

  const handleAIPersonaGenerated = (persona: Partial<BuyerPersona>) => {
    // Crear una persona con los datos generados por IA
    const personaFromAI = {
      ...form.getValues(),
      ...persona
    };
    
    // Inicializar colección con 1 persona generada por IA
    setCollection({
      totalPersonas: 1,
      currentPersonaIndex: 0,
      personas: [personaFromAI as BuyerPersona],
      completed: [false]
    });
    
    form.reset(personaFromAI);
    setStep('create-personas');
    setShowAIAssistant(false);
  };

  if (step === 'select-count') {
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="max-w-4xl mx-auto space-y-6">
          <PersonaCountSelector onCountSelected={handleCountSelected} />
          
          <div className="grid md:grid-cols-2 gap-4">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-primary/50" onClick={() => setShowArchetypes(true)}>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Library className="w-6 h-6 text-primary" />
                  <CardTitle>Biblioteca de Arquetipos</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Elige entre 14 arquetipos predefinidos por industria y personalízalos a tu medida.
                </p>
                <Badge variant="secondary">Rápido y eficiente</Badge>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-primary/50" onClick={() => setShowAIAssistant(true)}>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-6 h-6 text-primary" />
                  <CardTitle>Asistente IA Interactivo</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  El asistente IA te hará preguntas y generará automáticamente tu buyer persona.
                </p>
                <Badge variant="secondary">Personalizado y guiado</Badge>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-primary/50 flex flex-col items-center justify-center p-6">
              <Upload className="w-6 h-6 text-primary mb-2" />
              <p className="text-sm text-muted-foreground mb-3">Sube tu archivo de buyer persona existente</p>
              <DocumentUploadButton documentType="buyer-persona" label="Subir Buyer Persona" />
            </Card>
          </div>
        </div>

        <Dialog open={showArchetypes} onOpenChange={setShowArchetypes}>
          <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
            <ArchetypeLibrary 
              onSelectArchetype={handleArchetypeSelected}
              onClose={() => setShowArchetypes(false)}
            />
          </DialogContent>
        </Dialog>

        <Dialog open={showAIAssistant} onOpenChange={setShowAIAssistant}>
          <DialogContent className="max-w-3xl">
            {companyInfo && (
              <AIPersonaAssistant
                companyInfo={companyInfo}
                onPersonaGenerated={handleAIPersonaGenerated}
                onClose={() => setShowAIAssistant(false)}
              />
            )}
          </DialogContent>
        </Dialog>
      </div>
    );
  }

  if (step === 'preview-all') {
    return <BuyerPersonaPreview personas={collection.personas} />;
  }

  const currentPersona = collection.personas[collection.currentPersonaIndex];
  const isCurrentPersonaComplete = collection.completed[collection.currentPersonaIndex];

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-6xl mx-auto">
        <PersonaHeader s={s} />

        <PersonaFormBody s={s} />
      </div>
    </div>
  );
};