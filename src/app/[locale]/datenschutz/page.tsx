import { pageMetadata } from "@/lib/site-metadata";
import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { notFound } from "next/navigation";
import { isLocale } from "@/config/site";
import { Surface } from "@/components/ui/surface";
import type { Localized } from "@/lib/i18n";
import { textTitle } from "@/components/ui/typography";
import { cn } from "@/lib/utils";

const route = "/datenschutz";

const datenschutzMeta: Localized<{ title: string; description: string }> = {
  de: { title: "Datenschutzerklärung", description: "Informationen zur Verarbeitung personenbezogener Daten auf b*alance Südtirol." },
  it: { title: "Informativa sulla privacy", description: "Informazioni sul trattamento dei dati personali su b*alance Alto Adige." },
  en: { title: "Privacy Policy", description: "Information about the processing of personal data on b*alance South Tyrol." }
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const meta = datenschutzMeta[locale];
  return pageMetadata(locale, route, { title: meta.title, description: meta.description });
}

const content: Localized<{
  heading: string;
  lead: string;
  overviewTitle: string;
  overviewText: string;
  collectionTitle: string;
  checkLabel: string;
  checkText: string;
  logsLabel: string;
  logsText: string;
  rightsTitle: string;
  rightsText: string;
}> = {
  de: {
    heading: "Datenschutzerklärung",
    lead: "Schutz Ihrer Daten und Transparenz nach DSGVO.",
    overviewTitle: "1. Datenschutz auf einen Blick",
    overviewText:
      "Der Schutz Ihrer persönlichen Daten ist uns ein wichtiges Anliegen. Die Nutzung unserer Plattform ist weitgehend ohne Angabe personenbezogener Daten möglich.",
    collectionTitle: "2. Datenerfassung auf unserer Website",
    checkLabel: "Interaktiver Lebensraum-Check:",
    checkText:
      "Die Eingaben im Lebensraum-Check werden ausschließlich lokal in Ihrem Browser verarbeitet und gespeichert. Es findet keine serverseitige Profilbildung statt.",
    logsLabel: "Server-Log-Dateien:",
    logsText:
      "Der Provider der Seiten erhebt und speichert automatisch Informationen in sogenannten Server-Log-Dateien, die Ihr Browser automatisch an uns übermittelt (IP-Adresse, Browsertyp, Uhrzeit).",
    rightsTitle: "3. Ihre Rechte",
    rightsText:
      "Sie haben jederzeit das Recht auf unentgeltliche Auskunft über Ihre gespeicherten personenbezogenen Daten, deren Herkunft und Empfänger und den Zweck der Datenverarbeitung sowie ein Recht auf Berichtigung oder Löschung dieser Daten."
  },
  it: {
    heading: "Informativa sulla privacy",
    lead: "Tutela dei suoi dati e trasparenza ai sensi del GDPR.",
    overviewTitle: "1. La protezione dei dati in sintesi",
    overviewText:
      "La tutela dei suoi dati personali è per noi molto importante. La piattaforma può essere utilizzata in larga parte senza fornire dati personali.",
    collectionTitle: "2. Raccolta dei dati sul nostro sito",
    checkLabel: "Check interattivo degli habitat:",
    checkText:
      "I dati inseriti nel check degli habitat vengono elaborati e salvati esclusivamente in locale nel suo browser. Non avviene alcuna profilazione lato server.",
    logsLabel: "File di log del server:",
    logsText:
      "Il fornitore delle pagine raccoglie e salva automaticamente informazioni nei cosiddetti file di log del server, che il suo browser ci trasmette automaticamente (indirizzo IP, tipo di browser, orario).",
    rightsTitle: "3. I suoi diritti",
    rightsText:
      "Ha in ogni momento il diritto di ottenere gratuitamente informazioni sui suoi dati personali conservati, sulla loro origine, sui destinatari e sulla finalità del trattamento, nonché il diritto di farli rettificare o cancellare."
  },
  en: {
    heading: "Privacy Policy",
    lead: "Protecting your data and transparency under the GDPR.",
    overviewTitle: "1. Data protection at a glance",
    overviewText:
      "Protecting your personal data matters to us. The platform can largely be used without providing any personal data.",
    collectionTitle: "2. Data collection on our website",
    checkLabel: "Interactive Habitat Check:",
    checkText:
      "What you enter in the Habitat Check is processed and stored only locally in your browser. No profile is created on a server.",
    logsLabel: "Server log files:",
    logsText:
      "The hosting provider automatically collects and stores information in server log files that your browser transmits automatically (IP address, browser type, time).",
    rightsTitle: "3. Your rights",
    rightsText:
      "You have the right at any time to obtain, free of charge, information about the personal data stored about you, its origin, its recipients and the purpose of the processing, as well as the right to have this data corrected or deleted."
  }
};

export default async function DatenschutzPage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = content[locale];

  return (
    <div className="py-16 sm:py-24">
      <Container className="max-w-3xl">
        <h1 className="font-display text-[length:var(--text-display)] leading-[var(--leading-display)] text-[var(--color-ink)]">
          {t.heading}
        </h1>
        <p className="mt-4 text-lg text-[var(--color-muted)]">{t.lead}</p>

        <Surface level="sheet" className="mt-10 space-y-8 text-sm leading-7 text-[var(--color-ink)]">
          <section>
            <h2 className={cn(textTitle, "mb-2 text-[var(--color-ink)]")}>{t.overviewTitle}</h2>
            <p className="text-[var(--color-muted)]">{t.overviewText}</p>
          </section>

          <section>
            <h2 className={cn(textTitle, "mb-2 text-[var(--color-ink)]")}>{t.collectionTitle}</h2>
            <p>
              <strong>{t.checkLabel}</strong> {t.checkText}
            </p>
            <p className="mt-2">
              <strong>{t.logsLabel}</strong> {t.logsText}
            </p>
          </section>

          <section>
            <h2 className={cn(textTitle, "mb-2 text-[var(--color-ink)]")}>{t.rightsTitle}</h2>
            <p className="text-[var(--color-muted)]">{t.rightsText}</p>
          </section>
        </Surface>
      </Container>
    </div>
  );
}
