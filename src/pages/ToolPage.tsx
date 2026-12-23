import { Link, useParams } from "react-router-dom";
import { Check } from "lucide-react";
import { PublicLayout } from "@/components/site/PublicLayout";
import { Button } from "@/components/ui/button";
import { usePageMeta } from "@/hooks/use-page-meta";
import { getToolPage } from "@/content/tools";
import { TOOL_ICONS } from "@/content/tool-icons";
import { getPostMeta } from "@/content/blog/posts";
import NotFound from "./NotFound";

const List = ({ items }: { items: string[] }) => (
  <ul className="mt-4 space-y-3">
    {items.map((item) => (
      <li key={item} className="flex gap-3">
        <Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

export default function ToolPage() {
  const { slug } = useParams();
  const tool = getToolPage(slug);
  usePageMeta(
    tool
      ? { title: `${tool.title} — AI Content Lab`, description: tool.description, path: `/herramientas/${tool.slug}` }
      : { title: "Página no encontrada — AI Content Lab", noindex: true },
  );
  if (!tool) return <NotFound />;

  const posts = tool.relatedPosts.map(getPostMeta).filter(Boolean);

  return (
    <PublicLayout>
      <article className="mx-auto max-w-3xl px-4 py-14">
        <nav aria-label="Ruta" className="text-sm text-muted-foreground">
          <Link to="/herramientas" className="hover:text-foreground">Herramientas</Link> / {tool.name}
        </nav>
        <img
          src={TOOL_ICONS[tool.slug]}
          alt=""
          width={384}
          height={384}
          className="mt-8 h-24 w-24 rounded-[22%] shadow-glow"
        />
        <p className="mt-6 text-sm font-semibold uppercase tracking-widest text-muted-foreground">Plan {tool.plan}</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">{tool.title}</h1>
        <p className="mt-6 text-lg text-muted-foreground">{tool.intro}</p>
        <Button asChild size="lg" className="mt-8">
          <Link to="/register">{tool.plan === "Gratis" ? "Usarla gratis" : "Crear cuenta y probarla"}</Link>
        </Button>

        <h2 className="mt-14 text-2xl font-bold">Qué haces con {tool.name}</h2>
        <List items={tool.whatYouDo} />

        <h2 className="mt-12 text-2xl font-bold">Qué obtienes</h2>
        <List items={tool.whatYouGet} />

        {tool.limits && (
          <>
            <h2 className="mt-12 text-2xl font-bold">Lo que no hace</h2>
            <p className="mt-4">{tool.limits}</p>
          </>
        )}

        <h2 className="mt-12 text-2xl font-bold">Preguntas frecuentes</h2>
        <dl className="mt-4 space-y-6">
          {tool.faqs.map((faq) => (
            <div key={faq.q}>
              <dt className="font-semibold">{faq.q}</dt>
              <dd className="mt-1 text-muted-foreground">{faq.a}</dd>
            </div>
          ))}
        </dl>

        {posts.length > 0 && (
          <>
            <h2 className="mt-12 text-2xl font-bold">Para aprender más</h2>
            <ul className="mt-4 space-y-2">
              {posts.map((post) => (
                <li key={post!.slug}>
                  <Link to={`/blog/${post!.slug}`} className="text-primary underline">
                    {post!.title}
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </article>
    </PublicLayout>
  );
}
