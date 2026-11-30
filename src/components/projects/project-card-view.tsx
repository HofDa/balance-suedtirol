import Image from "next/image";
import { projectImageVariant } from "@/lib/image-variants";
import { getTranslations } from "@/config/translations";
import Link from "@/components/ui/site-link";
import { MapPin } from "lucide-react";
import type { ProjectCardData } from "@/types/project";
import type { Locale } from "@/config/site";
import { ProjectCardSponsor } from "./project-card-sponsor";
import { ProjectCategoryBadge, ProjectCategoryMarker } from "./project-category";
import type { ProjectCategoryId } from "@/config/project-categories";
import { withBasePath } from "@/lib/public-path";
import { textTitleTight } from "@/components/ui/typography";
import { cn } from "@/lib/utils";
import { ArrowIcon } from "@/components/ui/arrow-icon";

export type ProjectCardViewCopy = {
  view: string;
  status: string;
  statusValue: string;
  comingSoon: string;
  mainSponsor: string;
  placeholder: string;
  partner: string;
  sponsorOpen: string;
};

export function ProjectCardView({
  project,
  locale,
  copy,
  categoryLabels,
  /**
   * Benennt die Karte für die View-Transitions-API, damit der Browser sie beim
   * Filtern an ihre neue Rasterposition schiebt, statt sie neu zu zeichnen.
   */
  transitionName
}: {
  project: ProjectCardData;
  locale: Locale;
  copy: ProjectCardViewCopy;
  categoryLabels: Record<ProjectCategoryId, string>;
  transitionName?: string;
}) {
  const primaryCategory = project.categoryIds[0];
  // Noch ohne Detailseite: keine Verlinkung, kein Hover-Zoom, „Demnächst“ statt Status.
  const comingSoon = project.comingSoon === true;

  return (
    // Genau ein Link pro Karte: er liegt über der gesamten Fläche (after:inset-0).
    // Vorher führten Bild, Titel und Button als drei getrennte Links zum selben Ziel.
    <article
      style={transitionName ? { viewTransitionName: transitionName } : undefined}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-white transition duration-300",
        !comingSoon && "hover:border-[var(--color-forest)]/30 hover:shadow-[var(--shadow-hover)] focus-within:ring-2 focus-within:ring-[var(--color-forest)] focus-within:ring-offset-2"
      )}>
      <ProjectCategoryMarker categoryId={primaryCategory} />
      <div className="relative aspect-[16/10] overflow-hidden bg-[var(--color-sage)]/40">
        <Image
          src={withBasePath(projectImageVariant(project.image, "sm"))}
          alt=""
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className={cn("object-cover transition duration-500", !comingSoon && "group-hover:scale-[1.03]")}
        />
        {(project.imageCaption || project.image === "/placeholder-grid.svg") && (
          <p className="absolute inset-x-0 bottom-0 bg-white/90 px-4 py-2 text-xs text-[var(--color-muted)]">{project.imageCaption ?? getTranslations(locale).projectDetail.imagePending}</p>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {/* Die Lebensraum-Etiketten stehen unter dem Bild statt darauf: Bei
            zwei, drei Kategorien deckten sie sonst einen guten Teil des Fotos ab. */}
        <ul className="flex flex-wrap gap-1.5">
          {project.categoryIds.map((categoryId) => (
            <li key={categoryId}>
              <ProjectCategoryBadge
                categoryId={categoryId}
                label={categoryLabels[categoryId]}
                className="min-h-6 px-2 text-[11px]"
              />
            </li>
          ))}
        </ul>

        <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--color-muted)]">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <MapPin className="size-3.5 shrink-0" aria-hidden />
            {project.municipality}
          </span>
          <span aria-hidden>·</span>
          <span className="truncate">{project.organization}</span>
        </p>

        <h3 className={cn(textTitleTight, "mt-2 text-[var(--color-ink)] transition-colors", !comingSoon && "group-hover:text-[var(--color-forest)]")}>
          {comingSoon ? (
            project.title
          ) : (
            <Link
              href={`/${locale}/projekte/${project.slug}`}
              className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
            >
              {project.title}
              <span className="sr-only"> – {copy.view}</span>
            </Link>
          )}
        </h3>

        <p className="mt-2 line-clamp-3 text-sm leading-6 text-[var(--color-muted)]">{project.summary}</p>

        <ProjectCardSponsor
          mainSponsor={project.mainSponsor}
          additionalCount={project.additionalSponsorCount}
          copy={{
            mainSponsor: copy.mainSponsor,
            placeholder: copy.placeholder,
            partner: copy.partner,
            sponsorOpen: copy.sponsorOpen
          }}
        />

        {/* Containerabfrage statt Breakpoint: In drei Spalten auf dem Tablet ist
            die Kachel zu schmal für Status und Schaltfläche nebeneinander. */}
        <div className="@container mt-auto pt-5">
          <div className="flex flex-col gap-3 border-t border-[var(--color-line)] pt-4 @min-[17rem]:flex-row @min-[17rem]:items-end @min-[17rem]:justify-between">
            <span className="min-w-0 text-xs text-[var(--color-muted)]">
              <span className="block">{copy.status}</span>
              <span className="mt-0.5 block font-bold text-[var(--color-ink)]">
                {comingSoon ? copy.comingSoon : copy.statusValue}
              </span>
            </span>
            {!comingSoon && (
            <span className="inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--color-forest)] px-3.5 text-sm font-semibold text-white transition-colors group-hover:bg-[var(--color-ink)]" aria-hidden>
              {copy.view}
              <ArrowIcon />
            </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
