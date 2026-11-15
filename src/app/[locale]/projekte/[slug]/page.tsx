import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProjects, projects } from "@/data/projects";
import { isLocale, locales } from "@/config/site";
import { ProjectDetail } from "@/components/projects/project-detail";
import { pageMetadata } from "@/lib/site-metadata";

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const project = getProjects(locale).find((item) => item.slug === slug);
  if (!project) notFound();

  return pageMetadata(locale, `/projekte/${slug}`, {
    title: project.title,
    description: project.summary,
    image: { path: project.image, alt: `${project.title}, ${project.municipality}` }
  });
}

export function generateStaticParams() {
  return projects.flatMap((project) => locales.map((locale) => ({ locale, slug: project.slug })));
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const localizedProjects = getProjects(locale);
  const project = localizedProjects.find((item) => item.slug === slug);
  if (!project) notFound();

  const otherProjects = localizedProjects.filter((item) => item.slug !== project.slug);

  return <ProjectDetail project={project} otherProjects={otherProjects} locale={locale} />;
}
