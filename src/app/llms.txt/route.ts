import { locales, siteConfig } from "@/config/site";
import { getTranslations } from "@/config/translations";
import { getProjects } from "@/data/projects";
import { absolutePageUrl } from "@/lib/site-metadata";

// Statischer Export (`output: "export"` für GitHub Pages) verlangt das ausdrücklich.
export const dynamic = "force-static";

/**
 * Kurzfassung der Plattform für Sprachmodelle und KI-Suchen (llmstxt.org):
 * was die Seite ist, welche Seiten die belastbaren Aussagen tragen und welche
 * Projekte es gibt. Der Text entsteht aus denselben Quellen wie die Seiten
 * selbst und kann ihnen deshalb nicht widersprechen.
 */
export function GET() {
  const t = getTranslations("en");
  const page = (route: string) => absolutePageUrl(`/en${route}`);
  const clean = (text: string) => text.replace(/\s+/g, " ").trim();

  const lines = [
    `# ${siteConfig.name}`,
    "",
    `> ${clean(t.whatIs.lead)}`,
    "",
    "b*alance is a biodiversity platform for South Tyrol (Südtirol / Alto Adige), Italy. Every project listed is located in South Tyrol and tied to a named municipality.",
    `The site is published in German, Italian and English with identical content: ${locales
      .map((locale) => absolutePageUrl(`/${locale}`))
      .join(", ")}. The links below point to the English version.`,
    "",
    "## About the platform",
    "",
    `- [${t.whatIs.eyebrow}](${page("/was-ist-balance")}): ${clean(t.whatIs.lead)}`,
    `- [${t.about.eyebrow}](${page("/ueber-uns")}): ${clean(t.about.lead)}`,
    `- [${t.carbonStance.eyebrow}](${page("/co2-und-biodiversitaet")}): ${clean(t.carbonStance.lead)}`,
    "",
    "## Method and sources",
    "",
    `- [${t.methodology.metaTitle}](${page("/methodik")}): ${clean(t.methodology.metaDescription)}`,
    `- [Habitat Check](${page("/haus-tour")}): Interactive self-assessment that walks through a household room by room and reports CO₂, water, resources and biodiversity.`,
    "",
    "## Projects",
    "",
    `- [All projects](${page("/projekte")}): ${clean(t.projectsPage.copy)}`,
    ...getProjects("en").map(
      (project) =>
        `- [${project.title}](${page(`/projekte/${project.slug}`)}): ${clean(project.summary)} Location: ${project.municipality}.${
          project.organizationPending ? "" : ` Lead organisation: ${project.organization}.`
        }`
    ),
    "",
    "## Optional",
    "",
    `- [Submit a project](${page("/projekt-einreichen")}): How organisations propose a biodiversity project.`,
    ""
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" }
  });
}
