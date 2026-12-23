import { PublicLayout } from "@/components/site/PublicLayout";
import { Markdown } from "@/components/site/Markdown";
import { usePageMeta } from "@/hooks/use-page-meta";
import privacy from "@/content/legal/privacidad.md?raw";
import terms from "@/content/legal/terminos.md?raw";

const DOCS = {
  privacidad: {
    title: "Política de privacidad",
    description: "Qué datos recoge AI Content Lab, para qué los usa, con quién los comparte y cómo ejercer tus derechos.",
    body: privacy,
  },
  terminos: {
    title: "Términos de uso",
    description: "Condiciones de uso de AI Content Lab: cuenta, planes y pagos, prueba gratuita, contenido generado con IA y programa de afiliados.",
    body: terms,
  },
};

export default function LegalPage({ doc }: { doc: keyof typeof DOCS }) {
  const { title, description, body } = DOCS[doc];
  usePageMeta({ title: `${title} — AI Content Lab`, description, path: `/${doc}` });

  return (
    <PublicLayout>
      <article className="mx-auto max-w-3xl px-4 py-14">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">{title}</h1>
        <div className="mt-8">
          <Markdown>{body}</Markdown>
        </div>
      </article>
    </PublicLayout>
  );
}
