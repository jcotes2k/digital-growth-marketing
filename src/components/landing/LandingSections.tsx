import { STEPS, USE_CASES } from "./content";
import { useI18n } from "@/i18n/I18nProvider";

export const HowItWorks = () => {
  const { tr } = useI18n();
  return (
  <section id="como-funciona" className="scroll-mt-16 border-b">
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="text-3xl font-bold tracking-tight">{tr("Cómo funciona")}</h2>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        {tr("Un recorrido por etapas: cada paso alimenta al siguiente, así el contenido que generas habla de tu negocio y no de uno genérico.")}
      </p>
      <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step, index) => (
          <li key={step.title} className="rounded-lg border bg-card p-6">
            <span className="text-4xl font-bold text-primary/30" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-3 text-lg font-semibold">{tr(step.title)}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{tr(step.text)}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
  );
};

export const UseCases = () => {
  const { tr } = useI18n();
  return (
  <section className="border-b bg-muted/40">
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="text-3xl font-bold tracking-tight">{tr("Para quién es")}</h2>
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {USE_CASES.map((useCase) => (
          <article key={useCase.title} className="rounded-lg border bg-card p-6">
            <h3 className="text-lg font-semibold">{tr(useCase.title)}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{tr(useCase.text)}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
  );
};
