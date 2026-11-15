import type { Metadata } from "next";
import { locales, siteConfig, type Locale } from "../config/site";
import { staticPageHref, withBasePath } from "./public-path";

export const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://balance-suedtirol.it");

/** Sprache, auf die Suchmaschinen ohne passende Sprachfassung verweisen (`x-default`). */
export const defaultLocale: Locale = "de";

/** Vorschaubild für geteilte Links, wenn eine Seite kein eigenes Motiv hat. */
export const defaultSocialImage = { path: "/og-default.png", width: 1200, height: 630 };

const openGraphLocales: Record<Locale, string> = { de: "de_IT", it: "it_IT", en: "en_GB" };

/** Absolute URL einer Datei aus `public/`. */
export function absoluteSiteUrl(path: string) {
  return new URL(withBasePath(path), siteUrl.origin).href;
}

/**
 * Absolute URL einer Seite, so wie sie tatsächlich ausgeliefert wird: Der
 * statische Export legt Seiten als Verzeichnisse ab, dort endet die Adresse
 * auf `/`. Sitemap, strukturierte Daten und Canonical müssen dieselbe
 * Schreibweise tragen, sonst sieht eine Suchmaschine zwei Adressen.
 */
export function absolutePageUrl(path: string) {
  if (process.env.NEXT_PUBLIC_STATIC_EXPORT === "true") {
    return new URL(staticPageHref(path), siteUrl.origin).href;
  }
  return absoluteSiteUrl(path);
}

/** hreflang-Ziele einer Route, einschließlich `x-default`. */
export function languageAlternates(route = "", toUrl: (path: string) => string = absoluteSiteUrl) {
  return {
    ...Object.fromEntries(locales.map((language) => [language, toUrl(`/${language}${route}`)])),
    "x-default": toUrl(`/${defaultLocale}${route}`)
  } as Record<Locale | "x-default", string>;
}

// Next.js ergänzt den Schrägstrich des statischen Exports in Metadaten selbst;
// hier deshalb `absoluteSiteUrl` und nicht `absolutePageUrl`.
export function localizedAlternates(locale: Locale, route = ""): NonNullable<Metadata["alternates"]> {
  return {
    canonical: absoluteSiteUrl(`/${locale}${route}`),
    languages: languageAlternates(route)
  };
}

type SocialInput = {
  title: string;
  description: string;
  /** Pfad unter `public/`; fehlt er, steht das allgemeine Vorschaubild. */
  image?: { path: string; alt: string };
};

/** Canonical, hreflang, Open Graph und Twitter-Karte einer Seite. */
export function socialMetadata(
  locale: Locale,
  route: string,
  { title, description, image }: SocialInput
): Pick<Metadata, "alternates" | "openGraph" | "twitter"> {
  const images = image
    ? [{ url: absoluteSiteUrl(image.path), alt: image.alt }]
    : [
        {
          url: absoluteSiteUrl(defaultSocialImage.path),
          width: defaultSocialImage.width,
          height: defaultSocialImage.height,
          alt: siteConfig.name
        }
      ];

  return {
    alternates: localizedAlternates(locale, route),
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title,
      description,
      url: absoluteSiteUrl(`/${locale}${route}`),
      locale: openGraphLocales[locale],
      alternateLocale: locales.filter((language) => language !== locale).map((language) => openGraphLocales[language]),
      images
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: images.map((entry) => entry.url)
    }
  };
}

const DESCRIPTION_LIMIT = 160;

/**
 * Kürzt einen Seitentext auf die Länge, die Suchergebnisse und Link-Vorschauen
 * tatsächlich zeigen. Bevorzugt ganze Sätze; passt schon der erste nicht,
 * endet der Text an einer Wortgrenze mit Auslassungszeichen. So bestimmt die
 * Seite selbst, wo ihr Text endet, und nicht die Suchmaschine.
 */
export function metaDescription(text: string, limit = DESCRIPTION_LIMIT) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= limit) return clean;

  const sentences = clean.match(/[^.!?]+[.!?]+(?=\s|$)/g) ?? [];
  let whole = "";
  for (const sentence of sentences) {
    if ((whole + sentence).trim().length > limit) break;
    whole += sentence;
  }
  if (whole.trim().length >= limit / 2) return whole.trim();

  const cut = clean.slice(0, limit - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s.,;:!?–—-]+$/, "")}…`;
}

/** Vollständige Metadaten einer Unterseite. */
export function pageMetadata(locale: Locale, route: string, input: SocialInput): Metadata {
  const description = metaDescription(input.description);
  return { title: input.title, description, ...socialMetadata(locale, route, { ...input, description }) };
}

/** Bettet strukturierte Daten sicher in ein `<script type="application/ld+json">` ein. */
export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
