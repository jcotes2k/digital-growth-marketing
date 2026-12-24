import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FAQS } from "./faqs";
import { useI18n } from "@/i18n/I18nProvider";

export const FaqSection = () => {
  const { tr } = useI18n();
  return (
  <section id="preguntas" className="scroll-mt-16">
    <div className="mx-auto max-w-3xl px-4 py-16 lg:py-24">
      <h2 className="text-4xl font-extrabold leading-none md:text-5xl">{tr("Preguntas frecuentes")}</h2>
      <Accordion type="multiple" className="mt-8">
        {FAQS.map((faq, index) => (
          <AccordionItem key={faq.question} value={`faq-${index}`}>
            <AccordionTrigger className="text-left text-base">{tr(faq.question)}</AccordionTrigger>
            <AccordionContent forceMount className="text-muted-foreground data-[state=closed]:hidden">
              {tr(faq.answer)}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
  );
};
