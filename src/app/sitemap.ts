import type { MetadataRoute } from "next";
import { locales } from "@/config/site";
import { projects } from "@/data/projects";
import { absolutePageUrl, languageAlternates } from "@/lib/site-metadata";

// Statischer Export (`output: "export"` für GitHub Pages) verlangt das ausdrücklich.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {

  const staticRoutes = [
    { route: "", priority: 1.0, changeFrequency: "weekly" as const },
    { route: "/was-ist-balance", priority: 0.9, changeFrequency: "monthly" as const },
    { route: "/projekte", priority: 0.9, changeFrequency: "weekly" as const },
    { route: "/co2-und-biodiversitaet", priority: 0.8, changeFrequency: "monthly" as const },
    { route: "/haus-tour", priority: 0.8, changeFrequency: "monthly" as const },
    { route: "/ueber-uns", priority: 0.7, changeFrequency: "monthly" as const },
    { route: "/methodik", priority: 0.7, changeFrequency: "monthly" as const },
    { route: "/projekt-einreichen", priority: 0.7, changeFrequency: "monthly" as const },
    { route: "/projekt-einreichen/formular", priority: 0.6, changeFrequency: "monthly" as const },
    { route: "/impressum", priority: 0.3, changeFrequency: "yearly" as const },
    { route: "/datenschutz", priority: 0.3, changeFrequency: "yearly" as const }
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const { route, priority, changeFrequency } of staticRoutes) {
    for (const locale of locales) {
      entries.push({
        url: absolutePageUrl(`/${locale}${route}`),
        changeFrequency,
        priority,
        alternates: {
          languages: languageAlternates(route, absolutePageUrl)
        }
      });
    }
  }

  for (const project of projects) {
    const route = `/projekte/${project.slug}`;
    for (const locale of locales) {
      entries.push({
        url: absolutePageUrl(`/${locale}${route}`),
        changeFrequency: "weekly",
        priority: 0.8,
        alternates: {
          languages: languageAlternates(route, absolutePageUrl)
        }
      });
    }
  }

  return entries;
}
