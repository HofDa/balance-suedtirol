import { Container } from "@/components/ui/container";
import { heroImage } from "@/config/hero";
import { getTranslations } from "@/config/translations";
import type { Locale } from "@/config/site";
import { HeroActions } from "./hero-actions";
import { HeroBackdrop } from "./hero-backdrop";
import { HeroQuotes } from "./hero-quotes";
import { Label } from "@/components/ui/label";
import { focusRingOnDark } from "@/components/ui/focus";
import { textDisplay } from "@/components/ui/typography";
import { cn } from "@/lib/utils";

/**
 * Der Hero trägt eine Leitzeile, einen Satz dazu, was b*alance tut, und den
 * direkten Weg zu den Projekten. Kein Check-Knopf, keine Kennzahlen: Die Seite
 * erzählt darunter der Reihe nach – Vielfalt, Leistungen, Verlust, Projekte –
 * und erklärt das Modell erst danach.
 */
export function Hero({ locale }: { locale: Locale }) {
  const t = getTranslations(locale).hero;
  const { credit } = heroImage;

  return (
    <section
      className="hero relative isolate overflow-hidden bg-[var(--hero-ground)] [--hero-photo-height:clamp(14rem,44svh,26rem)]"
      aria-labelledby="hero-title"
    >
      <HeroBackdrop />

      <Container className="hero-shell relative flex min-h-[calc(100svh-4.5rem)] flex-col justify-center pb-10 pt-[calc(var(--hero-photo-height)-3rem)] lg:grid lg:justify-normal lg:grid-rows-[1fr_auto] lg:items-center lg:gap-6 lg:pt-12">
        <div className="max-w-[48rem]">
          <Label size="block" tone="moss" className="hero-reveal hero-reveal-eyebrow">
            {t.eyebrow}
          </Label>

          <h1
            id="hero-title"
            className={cn(textDisplay, "hero-reveal hero-reveal-headline mt-4 text-white")}
          >
            {/* Mobil läuft die Akzentzeile im Satz mit: Als eigener Block bricht
                sie bei 390 px in „Grundlage / unseres Lebens.“ um, und die
                Überschrift wird vierzeilig. */}
            {t.title} <span className="text-[var(--hero-bloom)] sm:block">{t.accent}</span>
          </h1>

          {/* Heller Text auf dunklem Grund: eine Spur mehr Durchschuss und
              Laufweite, sonst wirkt er gedrängt. */}
          <p className="hero-reveal hero-reveal-copy mt-5 max-w-[58ch] text-[length:var(--text-body)] leading-[1.75] tracking-[0.01em] text-white max-[359px]:mt-4 sm:text-[length:var(--text-body-lg)]">
            {t.copy}
          </p>

          <HeroActions locale={locale} />
        </div>

        <HeroQuotes locale={locale} />

        {credit ? (
          <p className="absolute bottom-3 right-5 text-xs font-medium text-white/90 sm:bottom-4 sm:text-sm">
            {t.photo}: <span className="text-white/80">{credit.photographer}</span> ·{" "}
            <a
              href={credit.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className={`text-white underline decoration-white/40 underline-offset-2 hover:decoration-white ${focusRingOnDark}`}
            >
              {credit.license}
            </a>
          </p>
        ) : null}
      </Container>
    </section>
  );
}
