import { Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useI18n } from "./I18nProvider";

/** Switches the interface between Spanish and English. */
export const LanguageSwitcher = ({ className }: { className?: string }) => {
  const { lang, setLang } = useI18n();
  const next = lang === "es" ? "en" : "es";
  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      className={cn("gap-1.5 px-2", className)}
      onClick={() => setLang(next)}
      aria-label={lang === "es" ? "Switch to English" : "Cambiar a español"}
    >
      <Languages className="h-4 w-4" aria-hidden="true" />
      <span className="text-xs font-semibold uppercase">{next}</span>
    </Button>
  );
};
