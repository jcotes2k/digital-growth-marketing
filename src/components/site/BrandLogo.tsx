import logoSymbol from "@/assets/brand/logo-symbol.png";
import { cn } from "@/lib/utils";

/** Logo de AI Content Lab: símbolo + nombre. El texto toma el color de la superficie. */
export const BrandLogo = ({ className, size = "md" }: { className?: string; size?: "md" | "lg" }) => (
  <span className={cn("inline-flex items-center gap-2 whitespace-nowrap font-display font-bold tracking-tight", className)}>
    <img
      src={logoSymbol}
      alt=""
      width={160}
      height={160}
      className={size === "lg" ? "h-12 w-12" : "h-8 w-8"}
    />
    <span className={size === "lg" ? "text-2xl" : "text-base sm:text-lg"}>
      AI Content <span className="text-primary">Lab</span>
    </span>
  </span>
);
