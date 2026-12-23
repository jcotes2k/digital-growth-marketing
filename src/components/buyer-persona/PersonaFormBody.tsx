import { Form } from '@/components/ui/form';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { DemographicsForm } from '@/components/forms/DemographicsForm';
import { PersonalityForm } from '@/components/forms/PersonalityForm';
import { MotivationsForm } from '@/components/forms/MotivationsForm';
import { ChannelsForm } from '@/components/forms/ChannelsForm';
import { BusinessForm } from '@/components/forms/BusinessForm';
import { BeliefsForm } from '@/components/forms/BeliefsForm';
import { InfluencesForm } from '@/components/forms/InfluencesForm';
import { ContentForm } from '@/components/forms/ContentForm';
import { BuyerPersonaPreview } from '@/components/BuyerPersonaPreview';
import { tabs, type BuyerPersonaFormState } from '@/hooks/use-buyer-persona-form';

export const PersonaFormBody = ({ s }: { s: BuyerPersonaFormState }) => {
  const {
    activeTab,
    setActiveTab,
    collection,
    form,
    markPersonaComplete,
    currentTabIndex,
    onNext,
    onPrev,
  } = s;
  const currentPersona = s.collection.personas[s.collection.currentPersonaIndex];
  const isCurrentPersonaComplete = s.collection.completed[s.collection.currentPersonaIndex];

  return (
    <>
      <Form {...form}>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-9 mb-8">
            {tabs.map((tab) => (
              <TabsTrigger 
                key={tab.id} 
                value={tab.id}
                className="text-xs"
              >
                {tab.title}
              </TabsTrigger>
            ))}
          </TabsList>

          <Card className="min-h-[600px]">
            <CardHeader>
              <CardTitle>{tabs.find(t => t.id === activeTab)?.title}</CardTitle>
              <CardDescription>{tabs.find(t => t.id === activeTab)?.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <TabsContent value="demographics" className="mt-0">
                <DemographicsForm control={form.control} />
              </TabsContent>

              <TabsContent value="personality" className="mt-0">
                <PersonalityForm control={form.control} />
              </TabsContent>

              <TabsContent value="motivations" className="mt-0">
                <MotivationsForm control={form.control} />
              </TabsContent>

              <TabsContent value="channels" className="mt-0">
                <ChannelsForm control={form.control} />
              </TabsContent>

              <TabsContent value="business" className="mt-0">
                <BusinessForm control={form.control} />
              </TabsContent>

              <TabsContent value="beliefs" className="mt-0">
                <BeliefsForm control={form.control} />
              </TabsContent>

              <TabsContent value="influences" className="mt-0">
                <InfluencesForm control={form.control} />
              </TabsContent>

              <TabsContent value="content" className="mt-0">
                <ContentForm control={form.control} />
              </TabsContent>

              <TabsContent value="preview" className="mt-0">
                <div className="space-y-6">
                  <BuyerPersonaPreview personas={[collection.personas[collection.currentPersonaIndex]]} />

                  <div className="flex justify-center">
                    <Button 
                      onClick={markPersonaComplete}
                      size="lg"
                      disabled={isCurrentPersonaComplete}
                    >
                      {isCurrentPersonaComplete 
                        ? '✓ Persona Completada' 
                        : collection.currentPersonaIndex < collection.totalPersonas - 1
                          ? 'Completar y Siguiente Persona'
                          : 'Completar Todas las Personas'
                      }
                    </Button>
                  </div>
                </div>
              </TabsContent>

              <div className="flex justify-between mt-8">
                <Button 
                  variant="outline" 
                  onClick={onPrev}
                  disabled={currentTabIndex === 0}
                >
                  Anterior
                </Button>

                <Button 
                  onClick={onNext}
                  disabled={currentTabIndex === tabs.length - 1}
                >
                  Siguiente
                </Button>
              </div>
            </CardContent>
          </Card>
        </Tabs>
      </Form>
    </>
  );
};
