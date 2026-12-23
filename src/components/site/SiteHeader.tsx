import { Link, NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "./BrandLogo";
import { LanguageSwitcher } from "@/i18n/LanguageSwitcher";
import { useI18n } from "@/i18n/I18nProvider";

const NAV = [
  { to: "/herramientas", label: "Herramientas" },
  { to: "/blog", label: "Blog" },
  { to: "/nosotros", label: "Nosotros" },
];

export const SiteHeader = () => {
  const { tr } = useI18n();
  return (
  <header className="theme-ink fixed top-0 left-0 right-0 z-40 border-b bg-background/90 backdrop-blur-sm">
    <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:gap-3">
      <Link to="/" aria-label="AI Content Lab, inicio">
        <BrandLogo />
      </Link>
      <nav aria-label="Principal" className="flex items-center gap-3 text-sm text-muted-foreground md:gap-6">
        {NAV.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `hover:text-foreground ${item.to === "/nosotros" ? "hidden sm:inline" : ""} ${item.to === "/herramientas" ? "max-[479px]:hidden" : ""} ${isActive ? "font-medium text-foreground" : ""}`
            }
          >
            {tr(item.label)}
          </NavLink>
        ))}
      </nav>
      <div className="flex items-center gap-1 sm:gap-2">
        <LanguageSwitcher />
        <Button asChild variant="ghost" size="sm" className="hidden md:inline-flex">
          <Link to="/auth">{tr("Iniciar sesión")}</Link>
        </Button>
        <Button asChild size="sm" className="px-2.5 sm:px-3">
          <Link to="/register">{tr("Crear cuenta")}</Link>
        </Button>
      </div>
    </div>
  </header>
  );
};
