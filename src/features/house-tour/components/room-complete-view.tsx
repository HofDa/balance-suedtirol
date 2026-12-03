"use client";

import { useMemo } from "react";
import { BookOpen, Check, ChevronRight, Home, SkipForward, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { focusRingTool } from "@/components/ui/focus";
import { useTourI18n } from "../i18n/context";
import type { LocalizedRoom } from "../i18n/localize";
import { POINTS, levers as findLevers } from "../model/game";
import { optionValues, totalValues } from "../model/calculator";
import { everydayLine } from "../model/everyday";
import type { Rich } from "../i18n/ui";
import type { TourRoom } from "../model/types";
import { objectImage } from "./game/knowledge-card";

function RichLine({ parts }: { parts: Rich }) {
  return (
    <>
      {parts.map((part, index) =>
        typeof part === "string" ? part : (
          <strong key={index} className="font-semibold text-[var(--color-ink)]">{part.b}</strong>
        )
      )}
    </>
  );
}

/**
 * Raumabschluss als Runde im Rückblick: je Gegenstand die eigene Antwort in
 * dem Satz aus dem Alltag, den man beim Eingeben gesehen hat, und welche
 * Karten gesammelt sind. Jede Zeile führt direkt zum Gegenstand zurück oder
 * öffnet die zugehörige Wissenskarte; darüber steht der größte Hebel im Raum.
 */
export function RoomCompleteView({
  room,
  answers,
  adjustments,
  cardsRead,
  nextRoom,
  allComplete,
  reduceMotion,
  onSelectObject,
  onOpenCard,
  onResults,
  onNextRoom,
  onHouse
}: {
  room: TourRoom | LocalizedRoom;
  answers: Record<string, string>;
  adjustments: Record<string, number>;
  cardsRead: Record<string, true>;
  nextRoom?: TourRoom;
  allComplete: boolean;
  reduceMotion: boolean | null;
  onSelectObject: (index: number) => void;
  onOpenCard: (questionId: string) => void;
  onResults: () => void;
  onNextRoom: () => void;
  onHouse: () => void;
}) {
  const { t, locale } = useTourI18n();
  const completion = "completion" in room ? room.completion : room.description;
  const rows = room.questions.map((question, index) => {
    const answerId = answers[question.id];
    const answered = Boolean(answerId);
    const read = Boolean(cardsRead[question.id]);
    const points = (answered ? POINTS.found : 0) + (read ? POINTS.card : 0);
    const option = question.options.find((item) => item.id === answerId);
    const line = option
      ? everydayLine(question.id, optionValues(question.id, option.id, answers, adjustments), null, option.impact, locale).headline
      : null;
    return { question, index, answered, read, points, line };
  });
  const roomPoints = rows.reduce((sum, row) => sum + row.points, 0);
  const anyAnswered = rows.some((row) => row.answered);

  const roomInsight = useMemo(() => {
    if (!anyAnswered) return null;
    const roomAnswers = Object.fromEntries(
      room.questions
        .filter((item) => answers[item.id])
        .map((item) => [item.id, answers[item.id]])
    );
    const roomTotals = totalValues(roomAnswers, adjustments);
    const topLever = findLevers(answers, adjustments, roomTotals).find((lever) => lever.roomId === room.id);
    if (!topLever) return { kind: "optimal" as const };
    const localizedQuestion = room.questions.find((item) => item.id === topLever.questionId);
    const optionLabel = localizedQuestion?.options.find((item) => item.id === topLever.best.id)?.label ?? topLever.best.label;
    const topicLabel = t.topics[topLever.questionId] ?? localizedQuestion?.sceneLabel ?? topLever.sceneLabel;
    return { kind: "lever" as const, topic: topicLabel, option: optionLabel };
  }, [anyAnswered, room, answers, adjustments, t.topics]);

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto flex min-h-full max-w-lg flex-col justify-center tour:pb-4"
    >
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-2xl font-semibold tracking-[-0.025em]">{t.roomComplete.title(room.title)}</h2>
        <motion.span
          initial={reduceMotion ? false : { scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 420, damping: 18, delay: reduceMotion ? 0 : 0.2 }}
          className="shrink-0 text-sm font-semibold tabular-nums text-[var(--color-forest)]"
        >
          +{roomPoints} {t.pointsShort}
        </motion.span>
      </div>
      <p className="mt-2 text-sm leading-6 text-[var(--color-muted)]">{completion}</p>

      {roomInsight && (
        <div className="mt-4 flex items-start gap-2.5 rounded-[var(--radius-lg)] bg-[var(--color-sage)]/45 px-3.5 py-2.5 text-xs leading-5 text-[var(--color-ink)]/85">
          <Sparkles className="mt-0.5 size-4 shrink-0 text-[var(--color-forest)]" aria-hidden />
          <p>
            {roomInsight.kind === "lever" ? (
              <RichLine parts={t.roomComplete.insightLever(roomInsight.topic, roomInsight.option)} />
            ) : (
              t.roomComplete.insightOptimal
            )}
          </p>
        </div>
      )}

      <ul className="mt-4 grid gap-1.5">
        {rows.map(({ question, index, answered, read, line }) => (
          <motion.li
            key={question.id}
            initial={reduceMotion ? false : { opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: reduceMotion ? 0 : 0.2 + index * 0.07, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex min-h-14 items-center gap-1.5 rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-white p-1.5 transition-colors hover:border-[var(--color-forest)]/45"
          >
            <button
              type="button"
              onClick={() => onSelectObject(index)}
              aria-label={t.roomComplete.editObject(question.sceneLabel)}
              className={cn(
                "flex min-h-11 min-w-0 flex-1 items-center gap-3 rounded-[var(--radius-md)] px-1 text-left transition-colors hover:bg-[var(--color-paper)]",
                focusRingTool
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={objectImage(question.id)} alt="" className="size-10 shrink-0 object-contain" />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold">{question.sceneLabel}</span>
                {line ? (
                  <span className="mt-0.5 block text-xs leading-4 text-[var(--color-muted)]">{line}</span>
                ) : (
                  <span className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-forest)]">
                    <SkipForward className="size-3" aria-hidden />
                    {t.roomComplete.skipped} · {t.roomComplete.catchUp}
                  </span>
                )}
              </span>
            </button>
            {answered && (
              <button
                type="button"
                onClick={() => onOpenCard(question.id)}
                title={read ? t.roomComplete.cardRead : t.roomComplete.cardUnread}
                aria-label={`${t.roomComplete.openCard(question.sceneLabel)} (${read ? t.roomComplete.cardRead : t.roomComplete.cardUnread})`}
                className={cn(
                  "inline-flex min-h-11 shrink-0 items-center gap-1 rounded-[var(--radius-md)] px-2.5 text-xs font-semibold transition-colors",
                  read
                    ? "text-[var(--color-forest)] hover:bg-[var(--color-ink)]/5"
                    : "bg-[var(--color-sage)]/55 text-[var(--color-forest)] hover:bg-[var(--color-sage)]",
                  focusRingTool
                )}
              >
                {read ? <Check className="size-3.5" aria-hidden /> : <BookOpen className="size-4" aria-hidden />}
                {!read && <span className="tabular-nums">+{POINTS.card}</span>}
              </button>
            )}
          </motion.li>
        ))}
      </ul>

      {/* Wie in jedem Schritt steht der Weg weiter mobil am unteren Rand; die
          Liste darüber darf scrollen, der nächste Raum liegt nie unter dem Falz. */}
      <div className="sticky bottom-0 -mx-4 mt-6 flex flex-wrap gap-3 border-t border-[var(--color-line)] bg-white px-4 py-2 tour:static tour:mx-0 tour:border-0 tour:p-0">
        <button
          type="button"
          onClick={allComplete ? onResults : onNextRoom}
          className={cn(
            "inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-forest)] px-5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-ink)]",
            focusRingTool
          )}
        >
          {allComplete ? t.roomComplete.toResults : t.roomComplete.next(nextRoom?.title ?? t.roomComplete.nextFallback)}
          <ChevronRight className="size-4" aria-hidden />
        </button>
        <button
          type="button"
          onClick={onHouse}
          className={cn(
            "inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-md)] px-4 text-sm font-semibold text-[var(--color-forest)] transition-colors hover:bg-[var(--color-ink)]/5",
            focusRingTool
          )}
        >
          <Home className="size-4" aria-hidden />
          {t.roomComplete.viewHouse}
        </button>
      </div>
    </motion.div>
  );
}
