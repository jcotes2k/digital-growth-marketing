import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { PublicLayout } from "@/components/site/PublicLayout";
import { Markdown } from "@/components/site/Markdown";
import { Button } from "@/components/ui/button";
import { usePageMeta } from "@/hooks/use-page-meta";
import { BLOG_POSTS, getPostMeta, loadPostBody, postCover } from "@/content/blog/posts";
import { getToolPage } from "@/content/tools";
import { SITE_URL } from "@/lib/site";
import NotFound from "./NotFound";

const formatDate = (date: string) =>
  new Date(`${date}T12:00:00`).toLocaleDateString("es", { day: "numeric", month: "long", year: "numeric" });

export default function BlogPost() {
  const { slug } = useParams();
  const post = getPostMeta(slug);
  const url = post ? `${SITE_URL}/blog/${post.slug}` : "";

  usePageMeta(
    post
      ? {
          title: `${post.title} — AI Content Lab`,
          description: post.description,
          path: `/blog/${post.slug}`,
          type: "article",
          image: `${SITE_URL}${postCover(post.slug).share}`,
          jsonLd: {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.description,
            datePublished: post.date,
            inLanguage: "es",
            mainEntityOfPage: url,
            image: `${SITE_URL}${postCover(post.slug).share}`,
            author: { "@type": "Organization", name: "AI Content Lab", url: `${SITE_URL}/` },
            publisher: { "@id": `${SITE_URL}/#organization` },
          },
        }
      : { title: "Página no encontrada — AI Content Lab", noindex: true },
  );

  const { data: body, isLoading, isError } = useQuery({
    queryKey: ["blog-post", slug],
    queryFn: () => loadPostBody(slug!),
    enabled: Boolean(post),
    staleTime: Infinity,
  });

  if (!post) return <NotFound />;

  const tool = getToolPage(post.tool);
  const related = BLOG_POSTS.filter((item) => item.category === post.category && item.slug !== post.slug).slice(0, 3);

  return (
    <PublicLayout>
      <article className="mx-auto max-w-3xl px-4 py-14">
        <nav aria-label="Ruta" className="text-sm text-muted-foreground">
          <Link to="/blog" className="hover:text-foreground">Blog</Link> / {post.category}
        </nav>
        <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight md:text-5xl">{post.title}</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.minutes} min de lectura · AI Content Lab
        </p>
        <p className="mt-6 text-lg text-muted-foreground">{post.description}</p>
        <img
          src={postCover(post.slug).share}
          alt=""
          width={1200}
          height={675}
          className="mt-8 aspect-video w-full rounded-lg bg-ink object-cover"
        />

        <div className="mt-8">
          {isLoading && <p className="text-muted-foreground">Cargando artículo…</p>}
          {isError && <p className="text-destructive">No se pudo cargar el artículo. Vuelve a intentarlo.</p>}
          {body && <Markdown>{body}</Markdown>}
        </div>

        <aside className="mt-12 rounded-lg border bg-muted/40 p-6">
          <h2 className="text-xl font-bold">
            {tool ? `Hazlo con ${tool.name}` : "Ponlo en práctica en AI Content Lab"}
          </h2>
          <p className="mt-2 text-muted-foreground">
            {tool ? tool.summary : "Ordena tu negocio, crea tu estrategia y genera tu contenido con IA."} Las seis
            primeras etapas son gratis.
          </p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <Button asChild>
              <Link to="/register">Crear cuenta gratis</Link>
            </Button>
            {tool && (
              <Button asChild variant="outline">
                <Link to={`/herramientas/${tool.slug}`}>Ver {tool.name}</Link>
              </Button>
            )}
          </div>
        </aside>

        {related.length > 0 && (
          <section className="mt-12">
            <h2 className="text-xl font-bold">Sigue leyendo</h2>
            <ul className="mt-4 space-y-2">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link to={`/blog/${item.slug}`} className="text-primary underline">
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </PublicLayout>
  );
}
