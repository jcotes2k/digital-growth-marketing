import { Link } from "react-router-dom";
import { CONTACT } from "@/lib/site";
import { TOOL_PAGES } from "@/content/tools";
import { BrandLogo } from "./BrandLogo";
import { useI18n } from "@/i18n/I18nProvider";

const linkClass = "hover:text-foreground";

export const SiteFooter = () => {
  const { tr } = useI18n();
  return (
  <footer className="theme-ink border-t">
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 text-sm text-muted-foreground sm:grid-cols-2 md:grid-cols-4">
      <div>
        <BrandLogo className="text-foreground" />
        <p className="mt-2">{tr("Plataforma de marketing de contenido con IA, en español.")}</p>
        <p className="mt-2">
          {tr("Un producto de")}{" "}
          <a href={CONTACT.website} target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">
            {CONTACT.owner}
          </a>
          .
        </p>
      </div>
      <nav aria-label="Herramientas" className="flex flex-col gap-2">
        <p className="font-semibold text-foreground">{tr("Herramientas")}</p>
        {TOOL_PAGES.map((tool) => (
          <Link key={tool.slug} to={`/herramientas/${tool.slug}`} className={linkClass}>
            {tr(tool.name)}
          </Link>
        ))}
      </nav>
      <nav aria-label="Recursos" className="flex flex-col gap-2">
        <p className="font-semibold text-foreground">{tr("Recursos")}</p>
        <Link to="/blog" className={linkClass}>Blog</Link>
        <Link to="/herramientas" className={linkClass}>{tr("Todas las herramientas")}</Link>
        <Link to="/register" className={linkClass}>{tr("Crear cuenta gratis")}</Link>
        <Link to="/auth" className={linkClass}>{tr("Iniciar sesión")}</Link>
      </nav>
      <nav aria-label="Empresa" className="flex flex-col gap-2">
        <p className="font-semibold text-foreground">{tr("Empresa")}</p>
        <Link to="/nosotros" className={linkClass}>{tr("Quiénes somos y contacto")}</Link>
        <Link to="/privacidad" className={linkClass}>{tr("Política de privacidad")}</Link>
        <Link to="/terminos" className={linkClass}>{tr("Términos de uso")}</Link>
        <a href={`mailto:${CONTACT.email}`} className={linkClass}>{CONTACT.email}</a>
      </nav>
    </div>
    <div className="border-t">
      <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-muted-foreground">
        © {new Date().getFullYear()} AI Content Lab · {CONTACT.location}
      </p>
    </div>
  </footer>
  );
};
