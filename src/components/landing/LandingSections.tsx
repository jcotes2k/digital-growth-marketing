import { STEPS, USE_CASES } from "./content";
import { SectionSplit } from "./SectionSplit";
import { useI18n } from "@/i18n/I18nProvider";

export const HowItWorks = () => {
  const { tr } = useI18n();
  return (
    <SectionSplit
      id="como-funciona"
      title={tr("Cómo funciona")}
      intro={tr("Un recorrido por etapas: cada paso alimenta al siguiente, así el contenido que generas habla de tu negocio y no de uno genérico.")}
    >
      <ol className="border-t-2 border-foreground">
        {STEPS.map((step, index) => (
          <li key={step.title} className="grid gap-x-6 gap-y-2 border-b py-7 sm:grid-cols-[5rem_1fr]">
            <span className="font-mono text-4xl font-medium leading-none text-primary sm:text-5xl" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <h3 className="text-2xl font-bold">{tr(step.title)}</h3>
              <p className="mt-2 max-w-xl text-muted-foreground">{tr(step.text)}</p>
              <p className="mt-4 font-mono text-xs text-foreground">
                <span className="text-muted-foreground">{tr("Sale de aquí")} → </span>
                {tr(step.output)}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </SectionSplit>
  );
};

export const UseCases = () => {
  const { tr } = useI18n();
  return (
    <SectionSplit title={tr("Para quién es")} className="bg-muted/40">
      <ul className="border-t-2 border-foreground">
        {USE_CASES.map((useCase) => (
          <li key={useCase.title} className="grid gap-2 border-b py-6 md:grid-cols-[2fr_3fr] md:gap-8">
            <h3 className="text-xl font-bold">{tr(useCase.title)}</h3>
            <p className="text-muted-foreground">{tr(useCase.text)}</p>
          </li>
        ))}
      </ul>
    </SectionSplit>
  );
};
