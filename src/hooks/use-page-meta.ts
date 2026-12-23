import { useEffect } from "react";
import { SITE_URL } from "@/lib/site";

interface PageMeta {
  title: string;
  description?: string;
  /** Ruta propia de la página, por ejemplo "/register". Se omite en páginas que no deben indexarse. */
  path?: string;
  noindex?: boolean;
  /** "article" para artículos del blog. */
  type?: "website" | "article";
  /** Datos estructurados propios de la página (por ejemplo, un artículo). */
  jsonLd?: Record<string, unknown>;
  /** Dirección completa de la imagen que se muestra al compartir la página. */
  image?: string;
}

const setAttr = (selector: string, attr: string, value: string | undefined) => {
  const el = document.head.querySelector(selector);
  if (!el || value === undefined) return () => {};
  const previous = el.getAttribute(attr);
  el.setAttribute(attr, value);
  return () => {
    if (previous !== null) el.setAttribute(attr, previous);
  };
};

/**
 * Da a cada página su propio título, descripción, dirección canónica y regla de indexación.
 * Al salir de la página se restauran los valores de index.html (los de la portada).
 */
export function usePageMeta({ title, description, path, noindex = false, type = "website", jsonLd: pageJsonLd, image }: PageMeta) {
  const pageJsonLdText = pageJsonLd ? JSON.stringify(pageJsonLd) : null;
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;
    const url = path ? `${SITE_URL}${path}` : undefined;
    const restores = [
      setAttr('meta[property="og:title"]', "content", title),
      setAttr('meta[name="twitter:title"]', "content", title),
      setAttr('meta[name="description"]', "content", description),
      setAttr('meta[property="og:description"]', "content", description),
      setAttr('meta[name="twitter:description"]', "content", description),
      setAttr('meta[name="robots"]', "content", noindex ? "noindex, nofollow" : undefined),
      setAttr('meta[property="og:type"]', "content", type),
      setAttr('meta[property="og:image"]', "content", image),
      setAttr('meta[name="twitter:image"]', "content", image),
    ];

    let pageScript: HTMLScriptElement | null = null;
    if (pageJsonLdText) {
      pageScript = document.createElement("script");
      pageScript.type = "application/ld+json";
      pageScript.dataset.page = "true";
      pageScript.textContent = pageJsonLdText;
      document.head.appendChild(pageScript);
    }

    // Una página sin dirección propia no debe declarar la portada como su versión canónica.
    const canonical = document.head.querySelector('link[rel="canonical"]');
    const ogUrl = document.head.querySelector('meta[property="og:url"]');
    const previousCanonical = canonical?.getAttribute("href") ?? null;
    const previousOgUrl = ogUrl?.getAttribute("content") ?? null;
    if (url) {
      canonical?.setAttribute("href", url);
      ogUrl?.setAttribute("content", url);
    } else {
      canonical?.removeAttribute("href");
      ogUrl?.removeAttribute("content");
    }

    // Las preguntas frecuentes solo se ven en la portada: sus datos estructurados no aplican aquí.
    const jsonLd = document.head.querySelector('script[type="application/ld+json"]:not([data-page])');
    const previousJsonLd = jsonLd?.textContent ?? null;
    if (jsonLd && previousJsonLd) {
      try {
        const data = JSON.parse(previousJsonLd);
        if (Array.isArray(data["@graph"])) {
          data["@graph"] = data["@graph"].filter((node: { "@type"?: string }) => node["@type"] !== "FAQPage");
          jsonLd.textContent = JSON.stringify(data);
        }
      } catch {
        // Se deja como está si no se puede leer.
      }
    }

    return () => {
      document.title = previousTitle;
      pageScript?.remove();
      restores.forEach((restore) => restore());
      if (previousCanonical !== null) canonical?.setAttribute("href", previousCanonical);
      if (previousOgUrl !== null) ogUrl?.setAttribute("content", previousOgUrl);
      if (jsonLd && previousJsonLd !== null) jsonLd.textContent = previousJsonLd;
    };
  }, [title, description, path, noindex, type, pageJsonLdText]);
}
