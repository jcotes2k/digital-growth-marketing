import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionSplitProps {
  id?: string;
  title: string;
  intro?: string;
  className?: string;
  children: ReactNode;
}

/** Sección asimétrica: titular fijo a la izquierda, contenido a la derecha. */
export const SectionSplit = ({ id, title, intro, className, children }: SectionSplitProps) => (
  <section id={id} className={cn("scroll-mt-16 border-b", className)}>
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 lg:grid-cols-12 lg:gap-12 lg:py-24">
      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-24">
          <h2 className="text-4xl font-extrabold leading-none md:text-5xl">{title}</h2>
          {intro && <p className="mt-5 text-muted-foreground">{intro}</p>}
        </div>
      </div>
      <div className="lg:col-span-8">{children}</div>
    </div>
  </section>
);
