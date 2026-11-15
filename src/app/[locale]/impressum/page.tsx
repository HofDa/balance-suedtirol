import { pageMetadata } from "@/lib/site-metadata";
import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { notFound } from "next/navigation";
import { isLocale } from "@/config/site";
import { Surface } from "@/components/ui/surface";
import type { Localized } from "@/lib/i18n";
import { textTitle } from "@/components/ui/typography";
import { cn } from "@/lib/utils";

const route = "/impressum";

const impressumMeta: Localized<{ title: string; description: string }> = {
  de: { title: "Impressum", description: "Rechtliche Informationen und Impressum der Plattform b*alance Südtirol." },
  it: { title: "Note legali", description: "Informazioni legali e colophon della piattaforma b*alance Alto Adige." },
  en: { title: "Legal Notice", description: "Legal information and colophon of the b*alance South Tyrol platform." }
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const meta = impressumMeta[locale];
  return pageMetadata(locale, route, { title: meta.title, description: meta.description });
}

// Die Angaben selbst (Betreiber, Anschrift, Kontakt) sind in allen Sprachen
// dieselben und stehen deshalb nur einmal im Markup; übersetzt wird der Rahmen.
const content: Localized<{
  heading: string;
  lead: string;
  publisherTitle: string;
  publisherName: string;
  seat: string;
  cityLine: string;
  contactTitle: string;
  email: string;
  phone: string;
  scienceTitle: string;
  scienceText: string;
  disclaimerTitle: string;
  disclaimerText: string;
}> = {
  de: {
    heading: "Impressum",
    lead: "Angaben gemäß Informationspflichten für digitale Dienste.",
    publisherTitle: "Herausgeber & Plattformbetreiber",
    publisherName: "b*alance Südtirol – Initiativgruppe Biodiversität",
    seat: "Rechtssitz von b*nature: derzeit bei b*coop",
    cityLine: "39042 Brixen (BZ), Südtirol – Italien",
    contactTitle: "Kontakt",
    email: "E-Mail",
    phone: "Telefon",
    scienceTitle: "Wissenschaftlicher Beirat & Datenquelle",
    scienceText:
      "Die Methodik und Wirkungsberechnungen basieren auf wissenschaftlichen Datenmodellen zur Südtiroler Artenvielfalt in Zusammenarbeit mit lokalen Forschungs- und Naturschutzpartnern (u. a. Eurac Research Biodiversity Monitoring).",
    disclaimerTitle: "Haftungsausschluss",
    disclaimerText:
      "Die Inhalte dieser Plattform wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen."
  },
  it: {
    heading: "Note legali",
    lead: "Informazioni ai sensi degli obblighi informativi per i servizi digitali.",
    publisherTitle: "Editore e gestore della piattaforma",
    publisherName: "b*alance Alto Adige – gruppo d’iniziativa per la biodiversità",
    seat: "Sede legale di b*nature: attualmente presso b*coop",
    cityLine: "39042 Bressanone (BZ), Alto Adige – Italia",
    contactTitle: "Contatti",
    email: "E-mail",
    phone: "Telefono",
    scienceTitle: "Comitato scientifico e fonte dei dati",
    scienceText:
      "La metodologia e i calcoli dell’impatto si basano su modelli di dati scientifici sulla biodiversità dell’Alto Adige, in collaborazione con partner locali della ricerca e della tutela della natura (tra cui Eurac Research Biodiversity Monitoring).",
    disclaimerTitle: "Esclusione di responsabilità",
    disclaimerText:
      "I contenuti di questa piattaforma sono stati redatti con la massima cura. Non possiamo tuttavia garantirne l’esattezza, la completezza e l’attualità."
  },
  en: {
    heading: "Legal Notice",
    lead: "Information provided under the disclosure obligations for digital services.",
    publisherTitle: "Publisher & platform operator",
    publisherName: "b*alance South Tyrol – biodiversity initiative group",
    seat: "Registered office of b*nature: currently at b*coop",
    cityLine: "39042 Brixen/Bressanone (BZ), South Tyrol – Italy",
    contactTitle: "Contact",
    email: "Email",
    phone: "Phone",
    scienceTitle: "Scientific advisory board & data source",
    scienceText:
      "The methodology and impact calculations are based on scientific data models of South Tyrol’s biodiversity, in cooperation with local research and nature conservation partners (including Eurac Research Biodiversity Monitoring).",
    disclaimerTitle: "Disclaimer",
    disclaimerText:
      "The content of this platform has been compiled with the greatest care. However, we cannot guarantee that it is accurate, complete or up to date."
  }
};

export default async function ImpressumPage({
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
            <h2 className={cn(textTitle, "mb-2 text-[var(--color-ink)]")}>{t.publisherTitle}</h2>
            <p className="font-medium">{t.publisherName}</p>
            <p>{t.seat}</p>
            <p>Vintlerstraße 34</p>
            <p>{t.cityLine}</p>
          </section>

          <section>
            <h2 className={cn(textTitle, "mb-2 text-[var(--color-ink)]")}>{t.contactTitle}</h2>
            <p>{t.email}: info@balance-suedtirol.it</p>
            <p>{t.phone}: +39 0471 000 000</p>
          </section>

          <section>
            <h2 className={cn(textTitle, "mb-2 text-[var(--color-ink)]")}>{t.scienceTitle}</h2>
            <p>{t.scienceText}</p>
          </section>

          <section>
            <h2 className={cn(textTitle, "mb-2 text-[var(--color-ink)]")}>{t.disclaimerTitle}</h2>
            <p className="text-[var(--color-muted)]">{t.disclaimerText}</p>
          </section>
        </Surface>
      </Container>
    </div>
  );
}
