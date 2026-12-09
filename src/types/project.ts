import type { ProjectCategoryId } from "../config/project-categories";

export type Sponsor = {
  name: string;
  /** Approved logo asset in /public. Falls back to a text wordmark when absent. */
  logo?: string;
  website?: string;
  /** Short, factual description of what the sponsor enables. */
  contribution?: string;
  /** Makes prototype sponsorship visibly distinguishable from real funding. */
  isPlaceholder?: boolean;
};

export type ProjectStatus = "support-needed" | "in-progress" | "monitoring" | "completed";

export type Project = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  /** The first habitat is the project's primary visual category. */
  categoryIds: ProjectCategoryId[];
  status: ProjectStatus;
  /** Kachel sichtbar, aber noch ohne Detailseite: Statt des Status steht „Demnächst“. */
  comingSoon?: boolean;
  municipality: string;
  organization: string;
  organizationWebsite?: string;
  /** Träger noch offen; deshalb keinen Prüfhinweis anzeigen. */
  organizationPending?: boolean;
  /** Rechtssitz des Projektträgers, auf der Projektseite unter dem Namen. */
  organizationAddress?: string;
  location?: { lat: number; lng: number };
  /** Kartenpunkt bezeichnet nur die ungefähre Ortslage. */
  locationApproximate?: boolean;
  /**
   * Einzelne Flächen, wenn ein Projekt an mehreren Orten arbeitet. Die
   * Projektseite listet sie statt der einen Gemeinde; `municipality` bleibt
   * die Kurzfassung für Karte, Kachel und Suche.
   */
  sites?: Array<{ name: string; municipality: string }>;
  image: string;
  /** Sichtbare Einordnung des Hauptbilds, etwa als noch offene Gestaltungsvision. */
  imageCaption?: string;
  /**
   * Fotopaar vom selben Standpunkt, vor und nach der Maßnahme. Fehlt es,
   * zeigt die Projektseite keinen Vorher/Nachher-Vergleich.
   */
  beforeAfter?: {
    before: string;
    after: string;
    /** Vertical scale used to align a rendering with the original aerial photo. */
    afterScaleY?: number;
    /** Normalized matching horizontal landmarks: rendered source to photo target. */
    afterAlignment?: Array<{ source: number; target: number }>;
    /** Beschriftung der Bildhälften, z. B. Aufnahmedaten; Fallback ist „Vorher“/„Nachher“. */
    beforeLabel?: string;
    afterLabel?: string;
    caption?: string;
    /**
     * Kennzeichnet ein bearbeitetes Platzhalterpaar statt echter Vorher-Fotos.
     * Solche Paare zeigt die Projektseite nicht; sie behält das Einzelbild als Hero.
     */
    isPlaceholder?: boolean;
  };
  /** Weitere Aufnahmen aus dem Projektgebiet; `credit` nur, wo eine Namensnennung gewünscht ist. */
  gallery?: Array<{ src: string; alt: string; caption?: string; credit?: string }>;
  /** Fehlt, solange das Finanzierungsziel nicht entschieden ist. */
  goal?: number;
  funded?: number;
  /** Letzter Tag, an dem unterstützt werden kann (ISO-Datum, z. B. "2027-03-31"). Fehlt, solange keine Frist feststeht. */
  fundingDeadline?: string;
  supporters: number;
  whyItMatters: string;
  impact: Array<{ value: string; label: string; description?: string }>;
  monitoring: {
    species: string;
    surveys: string;
    reporting: string;
    summary: string;
  };
  /** Hauptinvestor: nur private Geldgeber, nie die öffentliche Hand. */
  mainSponsor?: Sponsor;
  /**
   * Öffentliche Stelle, die das Projekt unterstützt (etwa das Amt für Natur).
   * Steht bewusst nicht als Hauptinvestor auf Kacheln, sondern nur ganz unten
   * auf der Projektseite.
   */
  supportedBy?: string;
  otherSponsors?: Sponsor[];
};

export type ProjectCardData = Pick<
  Project,
  | "slug"
  | "title"
  | "summary"
  | "categoryIds"
  | "status"
  | "municipality"
  | "organization"
  | "image"
  | "imageCaption"
  | "mainSponsor"
  | "comingSoon"
> & { additionalSponsorCount: number };

export type ProjectListItem = ProjectCardData & Pick<Project, "goal" | "funded">;
