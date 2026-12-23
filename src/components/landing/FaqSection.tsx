import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FAQS } from "./faqs";

export const FaqSection = () => (
  <section id="preguntas" className="scroll-mt-16">
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h2 className="text-3xl font-bold tracking-tight">Preguntas frecuentes</h2>
      <Accordion type="multiple" className="mt-8">
        {FAQS.map((faq, index) => (
          <AccordionItem key={faq.question} value={`faq-${index}`}>
            <AccordionTrigger className="text-left text-base">{faq.question}</AccordionTrigger>
            <AccordionContent forceMount className="text-muted-foreground data-[state=closed]:hidden">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);
