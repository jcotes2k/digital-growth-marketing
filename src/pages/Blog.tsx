import { Link } from "react-router-dom";
import { PublicLayout } from "@/components/site/PublicLayout";
import { usePageMeta } from "@/hooks/use-page-meta";
import { BLOG_POSTS, postCover } from "@/content/blog/posts";

export default function Blog() {
  usePageMeta({
    title: "Blog de marketing de contenido e IA — AI Content Lab",
    description:
      "Guías prácticas en español sobre marketing de contenidos, buyer persona, calendario editorial, redes sociales, AEO, GEO y agentes de IA.",
    path: "/blog",
  });

  return (
    <PublicLayout>
      <section className="mx-auto max-w-6xl px-4 py-14">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Blog</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Guías prácticas sobre estrategia, producción de contenido, redes sociales e inteligencia artificial.
        </p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((post, index) => (
            <li key={post.slug}>
              <Link
                to={`/blog/${post.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-lg border bg-card transition-colors hover:border-primary"
              >
                <img
                  src={postCover(post.slug).src}
                  alt=""
                  width={800}
                  height={450}
                  loading={index < 3 ? "eager" : "lazy"}
                  decoding="async"
                  className="aspect-video w-full bg-ink object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  {post.category} · {post.minutes} min
                </p>
                <h2 className="mt-2 text-lg font-semibold leading-snug">{post.title}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{post.description}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </PublicLayout>
  );
}
