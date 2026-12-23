import { Calendar, Mail, MessageCircle } from "lucide-react";
import { PublicLayout } from "@/components/site/PublicLayout";
import { usePageMeta } from "@/hooks/use-page-meta";
import { CONTACT } from "@/lib/site";

const STATS = [
  { value: "20+", label: "años de experiencia" },
  { value: "15+", label: "años en docencia" },
  { value: "302", label: "empresas asesoradas" },
  { value: "8.000+", label: "personas entrenadas" },
];

const CHANNELS = [
  { icon: MessageCircle, title: "WhatsApp", text: CONTACT.whatsappLabel, href: CONTACT.whatsappUrl },
  { icon: Mail, title: "Correo", text: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { icon: Calendar, title: "Agendar una cita", text: "Reserva una sesión", href: CONTACT.bookingUrl },
];

export default function About() {
  usePageMeta({
    title: "Quiénes somos y contacto — AI Content Lab",
    description:
      "AI Content Lab es un producto de Jaime Cotes, Agile Digital Coach con más de 20 años ayudando a empresas de Latinoamérica. Contacto por WhatsApp, correo o cita.",
    path: "/nosotros",
  });

  return (
    <PublicLayout>
      <article className="mx-auto max-w-3xl px-4 py-14">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Quiénes somos</h1>
        <p className="mt-6 text-lg text-muted-foreground">
          AI Content Lab es una plataforma de marketing de contenido con inteligencia artificial creada por{" "}
          <a href={CONTACT.website} target="_blank" rel="noopener noreferrer" className="text-primary underline">
            {CONTACT.owner}
          </a>
          , {CONTACT.role}, que lleva más de 20 años ayudando a empresas y emprendedores de Latinoamérica a crecer
          con estrategias digitales, marketing de contenido e inteligencia artificial.
        </p>

        <dl className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="rounded-lg border bg-card p-4">
              <dd className="text-3xl font-bold">{stat.value}</dd>
              <dt className="mt-1 text-sm text-muted-foreground">{stat.label}</dt>
            </div>
          ))}
        </dl>

        <h2 className="mt-12 text-2xl font-bold">Por qué existe AI Content Lab</h2>
        <p className="mt-4">
          La plataforma lleva a un producto el mismo orden de trabajo de la consultoría: primero estructurar el
          negocio, después definir la estrategia y, por último, lograr que tu propio equipo produzca el contenido.
          Por eso empieza con el Business Canvas y el Buyer Persona antes de generar una sola publicación.
        </p>
        <blockquote className="mt-6 border-l-4 border-primary pl-4 italic text-muted-foreground">
          «Lo que no se mide, no se controla y lo que no se controla no se puede mejorar.»
        </blockquote>

        <h2 id="contacto" className="mt-12 text-2xl font-bold">Contacto</h2>
        <p className="mt-4 text-muted-foreground">{CONTACT.location}.</p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-3">
          {CHANNELS.map(({ icon: Icon, title, text, href }) => (
            <li key={title}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="flex h-full flex-col rounded-lg border bg-card p-5 transition-colors hover:border-primary"
              >
                <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                <span className="mt-3 font-semibold">{title}</span>
                <span className="mt-1 break-words text-sm text-muted-foreground">{text}</span>
              </a>
            </li>
          ))}
        </ul>
      </article>
    </PublicLayout>
  );
}
