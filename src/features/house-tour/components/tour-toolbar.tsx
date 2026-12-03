"use client";

import Image from "next/image";
import Link from "@/components/ui/site-link";
import { BarChart3, Home, RotateCcw, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { withBasePath } from "@/lib/public-path";
import type { Locale } from "@/config/site";
import { focusRingTool } from "@/components/ui/focus";
import type { TourView } from "../model/types";
import { useTourI18n } from "../i18n/context";

/**
 * Der Punktestand ist zugleich der Weg in die Wissensmappe: Punkte entstehen
 * dort, wo Wissen gesammelt wird. Bei jedem Zuwachs federt die Zahl einmal.
 */
function PointsButton({ points, unreadCards = 0, onClick }: { points: number; unreadCards?: number; onClick: () => void }) {
  const reduce = useReducedMotion();
  const { t } = useTourI18n();
  return (
    <button
      type="button"
      onClick={onClick}
      title={t.toolbar.pointsAria(points)}
      aria-label={t.toolbar.pointsAria(points)}
      className={cn(
        "relative inline-flex min-h-11 items-center gap-1.5 rounded-[var(--radius-md)] px-2.5 text-xs font-semibold text-[var(--color-forest)] transition-colors hover:bg-[var(--color-ink)]/5",
        focusRingTool
      )}
    >
      <Sparkles className="size-4" aria-hidden />
      <motion.span
        key={points}
        initial={reduce || points === 0 ? false : { scale: 1.5, color: "var(--color-ink)" }}
        animate={{ scale: 1, color: "var(--color-forest)" }}
        transition={{ type: "spring", stiffness: 500, damping: 16 }}
        className="inline-block min-w-[2ch] tabular-nums"
      >
        {points}
      </motion.span>
      {unreadCards > 0 && (
        <span className="absolute right-1.5 top-2 size-2 rounded-full bg-[var(--color-forest)] ring-2 ring-[var(--color-paper)]" aria-hidden />
      )}
    </button>
  );
}

export function TourToolbar({
  locale,
  points,
  unreadCards = 0,
  canReset = true,
  onOpenFolder,
  view,
  completedObjects,
  totalObjects,
  onHouse,
  onReset,
  onResults
}: {
  locale: Locale;
  points: number;
  unreadCards?: number;
  canReset?: boolean;
  onOpenFolder: () => void;
  view: TourView;
  completedObjects: number;
  totalObjects: number;
  onHouse: () => void;
  onReset: () => void;
  onResults: () => void;
}) {
  const { t } = useTourI18n();
  return (
    <div className="flex h-full items-center justify-between gap-3 border-b border-[var(--color-line)] bg-[var(--color-paper)] px-3 sm:px-5">
      <div className="flex min-w-0 items-center gap-2">
      {/* Mobil ist die Kopfzeile der Website ausgeblendet; das Logo führt zurück. */}
      <Link
        href={`/${locale}`}
        aria-label={t.toolbar.logo}
        className={cn("inline-flex min-h-11 shrink-0 items-center tour:hidden", focusRingTool)}
      >
        <Image
          src={withBasePath("/balance-logo-harmonized.svg")}
          alt=""
          width={1280}
          height={610}
          sizes="64px"
          className="h-8 w-16 object-contain"
        />
      </Link>
      <span className="h-6 w-px bg-[var(--color-line)] tour:hidden" aria-hidden />
      <button
        type="button"
        onClick={onHouse}
        aria-current={view === "house" ? "page" : undefined}
        className={cn(
          "inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-md)] text-xs font-semibold transition-colors",
          view === "house" ? "text-[var(--color-forest)]" : "text-[var(--color-muted)] hover:text-[var(--color-ink)]",
          focusRingTool
        )}
      >
        <Home className="size-4" aria-hidden />
        <span className="max-[400px]:sr-only">{t.toolbar.home}</span>
      </button>
      </div>

      <div className="flex items-center gap-0.5 sm:gap-1">
        <PointsButton points={points} unreadCards={unreadCards} onClick={onOpenFolder} />
        {/* „12/21 Objekte“ las sich wie eine Anzeige, nicht wie ein Weg. Das
            Verb steht jetzt vorn, der Zähler dahinter. */}
        <button
          type="button"
          onClick={onResults}
          disabled={!completedObjects}
          aria-current={view === "results" ? "page" : undefined}
          title={completedObjects ? t.toolbar.resultsTitle : t.toolbar.resultsDisabledTitle}
          aria-label={
            completedObjects
              ? t.toolbar.resultsAria(completedObjects, totalObjects)
              : t.toolbar.resultsDisabledAria(totalObjects)
          }
          className={cn(
            "inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-md)] px-3 text-xs font-semibold text-[var(--color-forest)] transition-colors hover:bg-[var(--color-ink)]/5 disabled:opacity-45",
            view === "results" && "bg-[var(--color-ink)]/5",
            focusRingTool
          )}
        >
          <BarChart3 className="size-4" aria-hidden />
          {t.toolbar.results}
          <span className="tabular-nums text-[var(--color-ink)]/40 max-[400px]:hidden">
            {completedObjects}/{totalObjects}
          </span>
        </button>
        <button
          type="button"
          onClick={onReset}
          disabled={!canReset}
          title={t.toolbar.reset}
          aria-label={t.toolbar.reset}
          className={cn(
            "grid size-11 place-items-center rounded-full text-[var(--color-muted)] transition-colors hover:bg-[var(--color-ink)]/5 disabled:opacity-35",
            focusRingTool
          )}
        >
          <RotateCcw className="size-4" aria-hidden />
        </button>
      </div>
    </div>
  );
}
