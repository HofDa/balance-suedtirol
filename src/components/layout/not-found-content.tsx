import Image from "next/image";
import Link from "@/components/ui/site-link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { focusRing } from "@/components/ui/focus";
import { Label } from "@/components/ui/label";
import { textDisplay } from "@/components/ui/typography";
import { locales } from "@/config/site";
import type { Localized } from "@/lib/i18n";
import { withBasePath } from "@/lib/public-path";
import { cn } from "@/lib/utils";

const copy: Localized<{ title: string; text: string; home: string; projects: string }> = {
  de: {
    title: "Diese Seite gibt es nicht.",
    text: "Der Link ist veraltet oder die Adresse enthält einen Tippfehler.",
    home: "Zur Startseite",
    projects: "Zu den Projekten"
  },
  it: {
    title: "Questa pagina non esiste.",
    text: "Il link non è più valido oppure l’indirizzo contiene un errore.",
    home: "Alla pagina iniziale",
    projects: "Ai progetti"
  },
  en: {
    title: "This page does not exist.",
    text: "The link is out of date or the address contains a typo.",
    home: "Go to the homepage",
    projects: "See the projects"
  }
};

const linkClass = `inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--color-forest)] underline-offset-4 hover:underline ${focusRing}`;

/**
 * Eine unbekannte Adresse verrät ihre Sprache nicht zuverlässig, und der
 * statische Export kennt nur eine einzige 404-Datei. Die Seite spricht deshalb
 * alle drei Sprachen nebeneinander, statt eine zu raten.
 */
export function NotFoundContent({ showLogo = false }: { showLogo?: boolean }) {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        {showLogo ? (
          <Link href="/de" className={`mb-12 inline-flex ${focusRing}`}>
            <Image
              src={withBasePath("/balance-logo.webp")}
              alt="b*alance"
              width={448}
              height={214}
              sizes="112px"
              className="h-16 w-28 object-contain"
            />
          </Link>
        ) : null}
        <Label size="section">404</Label>
        <div className="mt-6 grid gap-10 lg:grid-cols-3 lg:gap-8">
          {locales.map((locale, index) => {
            const t = copy[locale];
            const Heading = index === 0 ? "h1" : "h2";
            return (
              <div key={locale} lang={locale} className="border-t border-[var(--color-line)] pt-6">
                <Heading className={cn(textDisplay, "text-[var(--color-ink)]")}>{t.title}</Heading>
                <p className="mt-4 text-base leading-7 text-[var(--color-muted)]">{t.text}</p>
                <ul className="mt-5">
                  <li>
                    <Link href={`/${locale}`} className={linkClass}>
                      {t.home} <ArrowRight className="size-4" aria-hidden />
                    </Link>
                  </li>
                  <li>
                    <Link href={`/${locale}/projekte`} className={linkClass}>
                      {t.projects} <ArrowRight className="size-4" aria-hidden />
                    </Link>
                  </li>
                </ul>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
