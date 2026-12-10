import type { Project, ProjectCardData, ProjectListItem } from "../types/project";
import type { Locale } from "../config/site";

const projectCatalog: Project[] = [
  {
    slug: "streuobstweide-und-hecken",
    title: "Streuobstweide und lebendige Hecken",
    summary: "Am Vereinssitz von Hirtenkultur Südtirol soll eine blumenreiche Weide mit alten Obstsorten und einer 150 Meter langen Hecke entstehen.",
    description: "Der Verein Hirtenkultur Südtirol VFG trägt das Projekt mit. Am Vereinssitz sollen mindestens 20 Obstbäume alter Sorten gepflanzt und eine 150 Meter lange Hecke aus verschiedenen Sträuchern angelegt werden. Die Fläche soll extensiv beweidet werden, damit die Weide offen bleibt und sich eine Vielfalt an Blumen entwickeln kann. Die Hecke bietet Vögeln Nistplätze und Kleinsäugern Deckung. Die Blüten auf der Weide und an den Gehölzen liefern Insekten Nahrung.",
    categoryIds: ["cultural-landscapes", "hedges", "meadows-dry-grasslands"],
    status: "support-needed",
    municipality: "Südtirol",
    organization: "Verein Hirtenkultur Südtirol VFG",
    organizationWebsite: "https://www.hirtenkultursuedtirol.org/",
    sites: [{ name: "Am Vereinssitz von Hirtenkultur Südtirol", municipality: "Südtirol" }],
    image: "/projects/streuobstweide-planung.webp",
    imageCaption: "Vision der geplanten Streuobstweide",
    supporters: 0,
    beforeAfter: {
      before: "/projects/streuobstweide-vorher.webp",
      after: "/projects/streuobstweide-planung.webp",
      beforeLabel: "Vorher",
      afterLabel: "Vision",
      caption: "Links das Foto der heutigen Weide, rechts eine KI-Visualisierung der geplanten Streuobstweide mit Hecke."
    },
    whyItMatters: "Streuobstwiesen und Streuobstweiden waren ein wichtiger Teil der extensiv genutzten Südtiroler Kulturlandschaft. Obstbau und Beweidung fanden auf derselben Fläche statt, während Hecken die Weiden gliederten. Das Projekt greift diese traditionelle Nutzung wieder auf. Es hilft, alte Obstsorten zu erhalten und schafft mit Bäumen, Sträuchern und blumenreichem Grünland verschiedene Lebensräume auf einer Fläche.",
    impact: [
      { value: "150 m", label: "Hecke aus unterschiedlichen Sträuchern" },
      { value: "20+", label: "Obstbäume alter Sorten" },
      { value: "Blumenvielfalt", label: "auf einer extensiv genutzten Weide" },
      { value: "Lebensraum", label: "für Vögel, Kleinsäuger und Insekten" }
    ],
    monitoring: {
      species: "Vögel, Kleinsäuger, Insekten und Blütenpflanzen",
      surveys: "Noch festzulegen",
      reporting: "Noch festzulegen",
      summary: "Wie die Entwicklung der Weide und der Hecke dokumentiert wird, wird in der weiteren Planung festgelegt."
    }
  },
  {
    // Projektbriefing Oktober 2026. Kauf und spätere Unterschutzstellung sind
    // geplant; Budget, genaue Parzelle und Monitoring sind noch offen.
    slug: "frangarter-moeser",
    title: "Trittsteinbiotope im Etschtal",
    summary: "Ein Hektar brachliegende Obstbaufläche soll zum Feuchtbiotop werden: eine neue Naturinsel im Etschtal und Auftakt für weitere vernetzte Lebensräume.",
    description: "Die Stiftung Landschaft Südtirol möchte eine zum Verkauf stehende, derzeit unbepflanzte Fläche im Etschtal erwerben. Ziel ist es, den einen Hektar dauerhaft für die Natur zu sichern und zu einem Feuchtbiotop zu entwickeln; eine offizielle Unterschutzstellung wird anschließend angestrebt. Drei Gestaltungsansätze setzen unterschiedliche Schwerpunkte auf offene Wasserflächen, Auwald oder Feuchtwiese. Welche Lebensräume in welchem Verhältnis entstehen, wird gemeinsam mit der Naturschutzbehörde und Fachleuten anhand des Wasserhaushalts und der ökologischen Eignung erarbeitet. Auch die mögliche Anbindung an bestehende Wassergräben wird dabei geprüft. Das Projekt soll den Anfang einer Reihe weiterer Trittsteinbiotope im Etschtal bilden – im Sinne der EU-Wiederherstellungsverordnung, die seit dem 18. August 2024 in Kraft ist.",
    categoryIds: ["wetlands", "waters", "forests", "meadows-dry-grasslands"],
    status: "support-needed",
    municipality: "Frangart, Eppan",
    organization: "Stiftung Landschaft Südtirol",
    organizationAddress: "Waltherhaus, Schlernstraße 1, 39100 Bozen, Südtirol",
    // Ortslage Frangart, kein bestätigter Parzellenstandort.
    location: { lat: 46.478, lng: 11.299 },
    locationApproximate: true,
    image: "/projects/frangarter-moeser-titel.webp",
    imageCaption: "Gestaltungsvision · Die endgültige Planung ist offen.",
    supporters: 0,
    whyItMatters: "In der intensiv bewirtschafteten Talsohle sind naturnahe Feuchtlebensräume selten geworden. Gerade hier kann ein Hektar wertvollen Rückzugsraum und Verbindungen zwischen verbliebenen Lebensräumen schaffen. Nach den Projektangaben ist der Grundwasserstand auf der Fläche hoch; Obstbau erfordert zum Teil aufwendige Geländeauffüllungen. Die Renaturierung greift stattdessen die feuchten Standortbedingungen auf und gibt einem Teil der früheren Feuchtlandschaft wieder Raum. Je nach Gestaltung können Amphibien, Libellen, weitere Insekten und feuchtigkeitsliebende Pflanzen profitieren. Für Zugvögel soll ein zusätzlicher Rast- und Nahrungsplatz im Umfeld der Jaufenroute entstehen. Die Nachbarschaft zur bereits gesicherten Stiftungsfläche bietet die Chance, zusammenhängenden Naturraum zu entwickeln. Der Kauf schafft dafür eine langfristige Grundlage; fachlich abgestimmte Pflege soll die Vielfalt erhalten.",
    impact: [
      { value: "1 ha", label: "Fläche für ein geplantes Feuchtbiotop" },
      { value: "3", label: "Gestaltungsansätze in fachlicher Abstimmung" },
      { value: "Vernetzung", label: "Anbindung an Wassergräben als Ziel" },
      { value: "Auftakt", label: "für weitere Trittsteinbiotope im Etschtal" }
    ],
    monitoring: {
      species: "Mögliche Zielgruppen: Amphibien, Libellen, weitere Insekten, Feuchtgebietsvegetation sowie Zug- und Brutvögel; vor Ort noch zu erheben",
      surveys: "Noch mit der Naturschutzbehörde und Fachleuten festzulegen",
      reporting: "Noch festzulegen",
      summary: "Ein Beobachtungsprogramm wird im Zuge der Fachplanung erarbeitet. Es soll die Entwicklung der Lebensräume und ihre Nutzung durch Tiere und Pflanzen nachvollziehbar machen. Artenvorkommen und messbare Entwicklungsziele sind noch zu erheben bzw. festzulegen."
    }
  },
  {
    // Projektstand vom Oktober 2026: Träger, Zeitplan, Budget und Monitoring
    // sind noch offen. Der Kartenpunkt bezeichnet vorerst nur den Ort Kiens.
    slug: "widumwiese-kiens",
    title: "Naturoase Garten Widum Kiens",
    summary: "Die Wiese beim Widum wird ökologisch aufgewertet, um Lebensraum für Vögel, Igel, Amphibien, Insekten und weitere Lebewesen zu schaffen.",
    description: "Die Fläche wird mit kleinen, aber wirksamen Maßnahmen ökologisch aufgewertet. Es werden einige zusätzliche Apfelbäume gepflanzt, die nicht heimischen Sträucher entfernt und heimische Sträucher in einer doppelten Reihe gesetzt. Ein kleiner Teich, ein Lebensraum für Insekten mit einer Wildbieneninsel und eine wilde Ecke für Igel und andere Lebewesen werden angelegt. Die neue Hecke dient Vögeln als Futterquelle und Nistplatz. Der kleine Teich schafft Lebensraum für Libellen, Amphibien und weitere wasserlebende Lebewesen. Mit diesem Projekt kommen wir dem Auftrag der Diözese nach, die Schöpfung zu bewahren und zu fördern.",
    categoryIds: ["hedges", "cultural-landscapes", "waters"],
    status: "support-needed",
    municipality: "Kiens",
    organization: "Noch zu klären",
    organizationPending: true,
    // Ungefähre Ortslage: https://mapcarta.com/18703318. Widumstandort noch bestätigen.
    location: { lat: 46.8086, lng: 11.8398 },
    locationApproximate: true,
    image: "/projects/widumwiese-kiens.webp",
    supporters: 0,
    beforeAfter: {
      before: "/projects/widumwiese-kiens-heute.webp",
      after: "/projects/widumwiese-kiens-vision.webp",
      beforeLabel: "Heute",
      afterLabel: "Vision",
      caption:
        "Die Wiese beim Widum heute aus der Luft und als Visualisierung nach der geplanten Aufwertung: Hecke, Teich, Insektenparadies und wilde Ecke."
    },
    whyItMatters: "Das Widum in Kiens liegt idyllisch am Ortsrand nahe der Felder und des Waldes. Sein großer Garten ist eine Mähwiese mit einigen großwüchsigen Apfelbäumen alter Sorten und einer Hecke aus hauptsächlich nicht heimischen Sträuchern. Diese Fläche bietet großes Potenzial für eine wenig aufwendige, aber ökologisch wertvolle Aufwertung – in einem Gebiet, in dem durch Verbauung und Intensivierung wenig Platz für Natur geblieben ist.",
    impact: [
      // Fläche laut Messung im Geobrowser (Rückmeldung Oktober 2026).
      { value: "2.700 m²", label: "Naturoase im Widumgarten" },
      { value: "45 m", label: "Hecke für Vögel und Kleinsäuger" },
      { value: "50 m²", label: "Insektenparadies mit Wildbieneninsel" },
      { value: "40 m²", label: "wilde Ecke für Igel & Co." },
      { value: "1", label: "Teich für Wasserlebewesen" }
    ],
    monitoring: {
      species: "Vögel, Igel, Amphibien, Libellen, Wildbienen und weitere Insekten",
      surveys: "Noch festzulegen",
      reporting: "Noch festzulegen",
      summary: "Das Beobachtungsprogramm wird im Zuge der weiteren Projektplanung festgelegt."
    }
  },
  {
    slug: "millander-au-erweiterung",
    comingSoon: true,
    title: "Millander Au – Erweiterung",
    summary:
      "Die Millander Au bei Brixen soll um eine ehemalige Apfelanlage wachsen: Teich, Feuchtwiese und Hecken für rund 130 Vogelarten im Jahr.",
    description:
      "Nördlich an das bestehende Biotop von rund 4,5 Hektar schließt eine ehemals intensiv bewirtschaftete Apfelanlage an. Sie soll zu einem großen Schilfteich, einer bei Hochwasser überfluteten Feuchtwiese, Heckenstreifen, Erleninseln und einem mäandrierenden Wasserlauf werden. Steilwände aus Lehm und Sand bieten Bienenfresser, Uferschwalbe und Eisvogel Brutröhren; ein Aussichtsturm am Eisackdamm, eine Beobachtungswand und eine Beobachtungshütte machen das Biotop behutsam erlebbar. Weitere Grundeigentümer:innen haben ihre Flächen für die Erweiterung in Aussicht gestellt.",
    categoryIds: ["wetlands", "waters", "cultural-landscapes"],
    status: "support-needed",
    municipality: "Brixen",
    organization: "Stiftung Landschaft Südtirol",
      organizationAddress: "Waltherhaus, Schlernstraße 1, 39100 Bozen, Südtirol",
    location: { lat: 46.70061111, lng: 11.65197222 },
    image: "/projects/millander-au-parzelle-mai-2026.webp",
    beforeAfter: {
      before: "/projects/millander-au-heute.webp",
      after: "/projects/millander-au-vision-v9.webp",
      afterScaleY: 1.108,
      afterAlignment: [
        { source: 0.022222, target: 0.000000 },
        { source: 0.124444, target: 0.111111 },
        { source: 0.224444, target: 0.222222 },
        { source: 0.276667, target: 0.277778 },
        { source: 0.326667, target: 0.333333 },
        { source: 0.424444, target: 0.444444 },
        { source: 0.527778, target: 0.555556 },
        { source: 0.625556, target: 0.666667 },
        { source: 0.680000, target: 0.722222 },
        { source: 0.727778, target: 0.777778 },
        { source: 0.860000, target: 0.888889 },
        { source: 1.000000, target: 1.000000 },
      ],
      beforeLabel: "Heute",
      afterLabel: "Vision",
      caption:
        "Die Millander Au heute aus der Luft und als Visualisierung nach der geplanten Erweiterung: Teiche, Feuchtwiesen und Hecken auf der ehemaligen Apfelanlage."
    },
      gallery: [
      { src: "/projects/millander-au-erweiterung-before.webp", alt: "Teich während der Erweiterungsarbeiten mit Bagger", caption: "Erweiterung des bestehenden Teichs mit der Forststation Brixen im Jänner 2025." },
      { src: "/projects/millander-au-erweiterung-after.webp", alt: "Erweiterter Teich mit begrünten Ufern", caption: "Dieselbe Fläche im Mai 2025, wenige Monate nach den Arbeiten." },
      { src: "/projects/millander-au-parzelle-mai-2026.webp", alt: "Mäandrierender Wasserlauf auf der renaturierten Parzelle", caption: "Die im März 2026 renaturierte Parzelle mit neuem Wasserlauf, zwei Monate später." },
      { src: "/projects/millander-au-hochwasser-2024.webp", alt: "Millander Au bei Hochwasser im Oktober 2024", caption: "Hochwasser im Oktober 2024: Die Au nimmt Wasser auf, das sonst flussabwärts drückt." },
      { src: "/projects/millander-au-hecke.webp", alt: "Blühende Hecke am Unterrichterweg", caption: "Hecke am Unterrichterweg, Brutplatz und Herbstnahrung für Singvögel." },
      { src: "/projects/millander-au-zwergdommel.webp", alt: "Zwergdommel im Schilf", caption: "Zwergdommel im Schilf. 2025 brütete sie erstmals seit rund 30 Jahren wieder in der Au.", credit: "Sepp Gamper" },
      { src: "/projects/millander-au-bekassine.webp", alt: "Bekassine am Ufer", caption: "Bekassine auf Nahrungssuche am Ufer, einer der Zugvögel, die hier rasten.", credit: "Sepp Gamper" }
    ],
    supporters: 0,
    supportedBy: "Amt für Natur – Autonome Provinz Bozen",
    whyItMatters:
      "Die Millander Au ist der Rest einer Auenlandschaft, die einst die gesamte Flusslandschaft von Brixen bis Albeins einnahm. 1988 wurde sie in letzter Sekunde vor der Nutzung als Bauschuttdeponie bewahrt und unter Schutz gestellt. Bei Schlechtwetterfronten über dem Alpenhauptkamm ist sie für Zugvögel eine überlebenswichtige Raststätte: Rund 130 Vogelarten werden hier jährlich nachgewiesen, 30 bis 35 davon brüten im Biotop. Die 2026 renaturierte Nachbarparzelle zeigt, wie schnell neue Lebensräume angenommen werden.",
    impact: [
      { value: "4,5 ha", label: "bestehendes Biotop" },
      { value: "ca. 3 ha", label: "geplante Erweiterung" },
      { value: "ca. 130", label: "Vogelarten pro Jahr" },
      { value: "30–35", label: "Brutvogelarten" }
    ],
    monitoring: {
      species: "Zug- und Brutvögel; mitprofitierend Amphibien, Libellen und weitere Insekten",
      surveys: "Laufende Vogelbeobachtung durch AuRaum, hyla und AVK Südtirol",
      reporting: "Noch festzulegen",
      summary: "Die jährliche Artenliste des Biotops und die Nachweise auf der 2026 renaturierten Parzelle zeigen, ob die neuen Teiche, Feuchtwiesen und Hecken die Zielarten erreichen. Der Berichtsrhythmus wird mit der Arbeitsgruppe noch festgelegt."
    }
  },
  {
    // Quelle: biotope_website.odt (Projektträger b*nature). Offene Punkte aus
    // dem Dokument sind hier als solche markiert statt geschätzt zu werden:
    // Gesamtfläche, Finanzierungsziel und das Monitoringprotokoll fehlen noch.
    slug: "meine-gemeinde-meine-natur",
    title: "Meine Gemeinde, meine Natur",
    summary:
      "Die Biotope vor unserer Haustür entdecken und pflegen: Eine Schaf- und Ziegenherde hält Trockenrasen und Magerweiden im Eisacktal offen.",
    description:
      "Mit Aktionen, bei denen Kinder und Erwachsene die Artenvielfalt dieser Lebensräume selbst entdecken, zeigen wir, wie wichtig sie sind. Den Erhalt und die Förderung der Biodiversität erreichen wir durch die Zusammenarbeit mit professionellen Hirt:innen, die mit ihren Nutztieren auf traditionelle Weise diese Lebensräume beweiden. Wo notwendig führen wir händisch Pflegemaßnahmen wie das Entfernen von Sträuchern und Bäumen zur Rückgewinnung von artenreicher Kulturlandschaft durch.",
    categoryIds: ["cultural-landscapes", "meadows-dry-grasslands"],
    status: "support-needed",
    municipality: "Klausen, Natz-Schabs",
    organization: "b*nature",
    // Übergangslösung: b*nature hat seinen Rechtssitz vorerst bei b*coop (siehe Impressum).
    organizationAddress: "c/o b*coop, Vintlerstraße 34, 39042 Brixen",
    location: { lat: 46.6497, lng: 11.5731 },
    // Die vierte Fläche wird ergänzt, sobald sie feststeht.
    sites: [
      { name: "Raier Moos", municipality: "Natz-Schabs" },
      { name: "Gufidaun", municipality: "Klausen" },
      { name: "Kloster Säben", municipality: "Klausen" }
    ],
    image: "/projects/meine-gemeinde-meine-natur-herde-herbst.webp",
    gallery: [
      { src: "/projects/meine-gemeinde-meine-natur-herde-herbst.webp", alt: "Ein Hirte beobachtet Schafe und Ziegen am herbstlichen Hang", caption: "Schafe und Ziegen bei der Herbstweide." },
      { src: "/projects/meine-gemeinde-meine-natur-muttner-pflege.webp", alt: "Drei Personen arbeiten mit Werkzeugen an einem bewaldeten Hang", caption: "Pflegearbeiten in Muttner im November 2026." },
      { src: "/projects/meine-gemeinde-meine-natur-trumbichl-bodentiere.webp", alt: "Becherlupen auf einer bebilderten Übersicht über Bodentiere", caption: "Bodentiere entdecken am Trumbichl im Mai 2026." },
      { src: "/projects/meine-gemeinde-meine-natur-mahd.webp", alt: "Blick über ein Mähgerät auf eine hochgewachsene Fläche, im Hintergrund arbeitet eine weitere Person", caption: "Die artenreiche Riedwiese wird gemäht, um die Verbrachung zu verringern und den eindringenden Rohrkolben zurückzudrängen." },
      { src: "/projects/meine-gemeinde-meine-natur-haufen-waldrand.webp", alt: "Schnittguthaufen auf einer gemähten Wiese am Waldrand", caption: "Am Waldrand gesammeltes Schnittgut." },
    ],
    supporters: 0,
    supportedBy: "Amt für Natur – Autonome Provinz Bozen",
    whyItMatters:
      "In fast jeder Ortschaft Südtirols finden wir natürliche und naturnahe Lebensräume, die seltene und gefährdete Lebensgemeinschaften vorweisen und daher als Biotop oder Naturdenkmal geschützt sind. Diese Gebiete befinden sich oft in unmittelbarer Nähe der Ortschaften und wurden meist durch geführte Beweidung von Menschen geschaffen und erhalten. Im Laufe der letzten Jahrzehnte wurde jedoch die Beweidung oft aufgegeben und diese wertvollen Lebensräume verbrachen und verbuschen. Ein vielblütiger Trockenrasen voller Insekten kann so in wenigen Jahren von Sträuchern und Bäumen überwachsen werden.",
    impact: [
      { value: "4", label: "artenreiche Wiesen und Weiden" },
      { value: "30 + 10", label: "Schafe und Ziegen" },
      { value: "40+", label: "Pflanzenarten" },
      { value: "Seltene Tiere", label: "viele seltene Tierarten" }
    ],
    monitoring: {
      species: "Noch festzulegen",
      surveys: "Noch festzulegen",
      reporting: "Noch festzulegen",
      summary: "Das Beobachtungsprogramm wird mit der Trägerorganisation noch festgelegt. Bis dahin steht hier keine Angabe, die sich später nicht halten ließe."
    }
  },
  {
    // Quelle: igel_website.odt (Projektträger b*nature). Offen im Dokument und
    // deshalb hier nicht ausgefüllt: Flächenangabe und Finanzierungsziel.
    slug: "vorfahrt-fuer-den-igel",
    title: "Vorfahrt für den Igel",
    summary:
      "Ein Projekt zu Schutz und Erforschung unseres wilden Nachbarn: Erhebungen zum Bestand, eine Sensibilisierungskampagne und vernetzte Igel-Straßen zwischen den Gärten.",
    description:
      "Wir klären, ob der Nördliche Weißbrustigel auch in Südtirol vorkommt und wo seine Verbreitungsgrenze verläuft. Gleichzeitig machen wir mit einer breit angelegten Kampagne auf den Igel und seinen Lebensraum aufmerksam: mit Citizen-Science-Aktionen, Workshops, analogen und digitalen Medien und kreativen Ideen, die möglichst viele Menschen erreichen. Und wir handeln konkret: Igel-Straßen verbinden Gärten und weitere Lebensräume, damit sich der Igel frei bewegen kann, und igelfreundliche Schulen schaffen ihm zusätzlichen Raum. Davon profitieren auch viele andere Arten, denn als Schirmart zieht der Igel zahlreiche weitere Pflanzen und Tiere mit.",
    categoryIds: ["settlement-areas", "cultural-landscapes", "forests"],
    status: "support-needed",
    municipality: "Südtirolweit",
    organization: "b*nature",
    // Übergangslösung: b*nature hat seinen Rechtssitz vorerst bei b*coop (siehe Impressum).
    organizationAddress: "c/o b*coop, Vintlerstraße 34, 39042 Brixen",
    location: { lat: 46.68, lng: 11.42 },
    image: "/projects/vorfahrt-fuer-den-igel-foto.webp",
    supporters: 0,
    supportedBy: "Amt für Natur – Autonome Provinz Bozen",
    whyItMatters:
      "Der Igel ist beliebt, scheint in Südtirol aber immer seltener zu werden. Belegen lässt sich das bisher nicht: Zu den heimischen Beständen gibt es keine konkreten Daten. Mit gezielten, standardisierten Erhebungen wollen wir diese Lücke schließen und dabei ein spannendes Rätsel lösen: Leben in Südtirol beide europäischen Igelarten? Neben dem in Europa weit verbreiteten Braunbrustigel (Erinaceus europaeus) ist hier auch der Nördliche Weißbrustigel (Erinaceus roumanicus) zu erwarten, denn er wurde in den östlichen Nachbarländern und -regionen bereits nachgewiesen.",
    impact: [
      { value: "1", label: "mögliche neue Säugetierart für Südtirol" },
      { value: "50+", label: "igelfreundliche Schulen" },
      { value: "50+", label: "Igel-Straßen" },
      { value: "Schirmart", label: "wer den Igel schützt, fördert viele weitere Arten" }
    ],
    monitoring: {
      species: "Braunbrustigel und Nördlicher Weißbrustigel; mitprofitierend Kleinsäuger, Insekten und Regenwürmer",
      surveys: "Standardisierte Bestandserhebungen, ergänzt durch Citizen-Science-Meldungen",
      reporting: "Noch festzulegen",
      summary: "Die Erhebungen sollen erstmals belastbare Zahlen zum Igelbestand liefern und zeigen, ob und wo in Südtirol die Verbreitungsgrenze zwischen den beiden Igelarten verläuft. Der Berichtsrhythmus wird mit der Trägerorganisation noch festgelegt."
    }
  }
];

// Temporarily unpublished; remove the slug here to make the project public again.
const hiddenProjectSlugs = new Set(["frangarter-moeser", "widumwiese-kiens", "millander-au-erweiterung"]);

export const projects: Project[] = projectCatalog.filter(
  (project) => !hiddenProjectSlugs.has(project.slug)
);

const projectTranslations: Record<Exclude<Locale, "de">, Record<string, Partial<Project>>> = {
  it: {
    "streuobstweide-und-hecken": {
      title: "Pascolo fruttato e siepi vive",
      summary: "Presso la sede di Hirtenkultur Südtirol è previsto un pascolo ricco di fiori, con varietà frutticole antiche e una siepe lunga 150 metri.",
      description: "L’associazione Hirtenkultur Südtirol VFG è tra i promotori del progetto. Presso la sua sede è prevista la piantumazione di almeno 20 alberi da frutto di varietà antiche e di una siepe di 150 metri composta da diversi arbusti. Il pascolo estensivo manterrà aperta l’area e favorirà la crescita di diverse specie di fiori. La siepe offrirà siti di nidificazione agli uccelli e riparo ai piccoli mammiferi. I fiori del pascolo e della siepe forniranno nutrimento agli insetti.",
      municipality: "Alto Adige",
      sites: [{ name: "Sede di Hirtenkultur Südtirol", municipality: "Alto Adige" }],
      imageCaption: "Visione del pascolo fruttato previsto",
      beforeAfter: {
        before: "/projects/streuobstweide-vorher.webp",
        after: "/projects/streuobstweide-planung.webp",
        beforeLabel: "Prima",
        afterLabel: "Visione",
        caption: "A sinistra la foto del pascolo attuale, a destra una visualizzazione generata con IA del futuro pascolo con alberi da frutto e siepe."
      },
      whyItMatters: "I prati e i pascoli alberati erano una parte importante del paesaggio rurale estensivo dell’Alto Adige. Frutticoltura e pascolo convivevano sugli stessi terreni, mentre le siepi delimitavano i pascoli. Riprendendo questa pratica, il progetto contribuisce a conservare le varietà frutticole antiche e riunisce in un’unica area habitat diversi, tra alberi, arbusti e prati fioriti.",
      impact: [
        { value: "150 m", label: "di siepe con diversi arbusti" },
        { value: "20+", label: "alberi da frutto di varietà antiche" },
        { value: "Varietà di fiori", label: "su un pascolo estensivo" },
        { value: "Habitat", label: "per uccelli, piccoli mammiferi e insetti" }
      ],
      monitoring: {
        species: "Uccelli, piccoli mammiferi, insetti e piante da fiore",
        surveys: "Da definire",
        reporting: "Da definire",
        summary: "Il metodo per documentare lo sviluppo del pascolo e della siepe sarà definito durante la progettazione."
      }
    },
    "frangarter-moeser": {
      title: "Biotopi di collegamento nella Val d’Adige",
      summary: "Un ettaro di terreno frutticolo incolto diventerà una zona umida: una nuova isola di natura nella Val d’Adige e il primo passo verso altri habitat collegati.",
      description: "La Stiftung Landschaft Südtirol intende acquistare un terreno in vendita, attualmente privo di alberi da frutto, nella Val d’Adige. L’obiettivo è assicurare stabilmente questo ettaro alla natura e trasformarlo in una zona umida, puntando successivamente alla tutela ufficiale come biotopo. Tre ipotesi progettuali privilegiano rispettivamente gli specchi d’acqua, il bosco ripariale o il prato umido. La combinazione degli habitat sarà definita insieme all’autorità competente per la tutela della natura e a esperti, sulla base del regime idrico e dell’idoneità ecologica. Sarà valutato anche un possibile collegamento ai fossi esistenti. Il progetto vuole avviare una serie di altri biotopi di collegamento nella Val d’Adige, in linea con il regolamento europeo sul ripristino della natura, in vigore dal 18 agosto 2024.",
      municipality: "Frangarto, Appiano",
      organizationAddress: "Casa Walther, Via Sciliar 1, 39100 Bolzano, Alto Adige",
      imageCaption: "Visione progettuale · La pianificazione definitiva è ancora aperta.",
      whyItMatters: "Nel fondovalle intensamente coltivato gli habitat umidi seminaturali sono diventati rari. Proprio qui un ettaro può offrire un prezioso rifugio e collegare gli habitat rimasti. Secondo le informazioni del progetto, sul terreno la falda è alta; la frutticoltura richiede talvolta onerosi riporti di terreno. La rinaturalizzazione valorizza invece le condizioni umide del sito, restituendo spazio a una parte dell’antico paesaggio. A seconda degli interventi potranno beneficiarne anfibi, libellule, altri insetti e piante legate agli ambienti umidi. Si vuole creare anche un ulteriore luogo di sosta e alimentazione per gli uccelli migratori lungo la rotta del Giovo. La vicinanza al terreno già acquisito dalla fondazione offre l’opportunità di sviluppare uno spazio naturale connesso. L’acquisto ne crea le basi a lungo termine; una gestione concordata con esperti dovrà conservarne la diversità.",
      impact: [
        { value: "1 ha", label: "superficie per una futura zona umida" },
        { value: "3", label: "ipotesi progettuali da valutare con esperti" },
        { value: "Connessione", label: "obiettivo di collegamento ai fossi" },
        { value: "Primo passo", label: "verso altri biotopi di collegamento nella Val d’Adige" }
      ],
      monitoring: {
        species: "Possibili gruppi obiettivo: anfibi, libellule, altri insetti, vegetazione delle zone umide e uccelli migratori e nidificanti; da rilevare sul posto",
        surveys: "Da definire con l’autorità competente per la tutela della natura e con esperti",
        reporting: "Da definire",
        summary: "Un programma di monitoraggio sarà elaborato durante la pianificazione tecnica per seguire lo sviluppo degli habitat e il loro utilizzo da parte di animali e piante. Le presenze delle specie e gli obiettivi misurabili sono ancora da rilevare e definire."
      }
    },
    "widumwiese-kiens": {
      title: "Oasi naturale nel giardino della canonica di Chienes",
      summary: "Il prato presso la canonica viene valorizzato dal punto di vista ecologico per creare habitat per uccelli, ricci, anfibi, insetti e altri esseri viventi.",
      municipality: "Chienes",
      organization: "Da chiarire",
      beforeAfter: {
        before: "/projects/widumwiese-kiens-heute.webp",
        after: "/projects/widumwiese-kiens-vision.webp",
        beforeLabel: "Oggi",
        afterLabel: "Visione",
        caption:
          "Il prato presso la canonica oggi dall’alto e come visualizzazione dopo la valorizzazione prevista: siepe, stagno, paradiso per gli insetti e angolo selvatico."
      },
      whyItMatters: "La canonica di Chienes si trova in una posizione idilliaca ai margini del paese, vicino ai campi e al bosco. Il suo grande giardino è un prato da sfalcio con alcuni grandi meli di antiche varietà e una siepe composta principalmente da arbusti non autoctoni. Quest’area offre un grande potenziale per una valorizzazione semplice ma ecologicamente preziosa, in una zona dove l’edificazione e l’intensificazione hanno lasciato poco spazio alla natura.",
      description: "L’area viene valorizzata dal punto di vista ecologico con interventi piccoli ma efficaci. Si piantano alcuni meli aggiuntivi, si rimuovono gli arbusti non autoctoni e si piantano arbusti autoctoni su due file. Si realizzano un piccolo stagno, un habitat per gli insetti con un’isola per le api selvatiche e un angolo selvatico per i ricci e altri esseri viventi. La nuova siepe offre cibo e siti di nidificazione agli uccelli. Il piccolo stagno crea habitat per libellule, anfibi e altri organismi acquatici. Con questo progetto rispondiamo all’incarico della diocesi di custodire e promuovere il creato.",
      impact: [
        { value: "2.700 m²", label: "oasi naturale nel giardino della canonica" },
        { value: "45 m", label: "siepe per uccelli e piccoli mammiferi" },
        { value: "50 m²", label: "paradiso per gli insetti con isola per le api selvatiche" },
        { value: "40 m²", label: "angolo selvatico per ricci & Co." },
        { value: "1", label: "stagno per organismi acquatici" }
      ],
      monitoring: {
        species: "Uccelli, ricci, anfibi, libellule, api selvatiche e altri insetti",
        surveys: "Da definire",
        reporting: "Da definire",
        summary: "Il programma di osservazione sarà definito durante la successiva pianificazione del progetto."
      }
    },
    "millander-au-erweiterung": {
      title: "Millander Au – Ampliamento",
      summary: "La Millander Au presso Bressanone deve crescere di un ex meleto: stagno, prato umido e siepi per circa 130 specie di uccelli all’anno.",
      description: "A nord del biotopo esistente di circa 4,5 ettari si trova un ex meleto a coltivazione intensiva. Diventerà un grande stagno con canneto, un prato umido inondato in caso di piena, fasce di siepi, isole di ontani e un corso d’acqua a meandri. Pareti ripide di argilla e sabbia offriranno cavità di nidificazione a gruccione, topino e martin pescatore; una torre panoramica sull’argine dell’Isarco, una parete di osservazione e un capanno renderanno il biotopo fruibile con discrezione. Altri proprietari hanno messo in prospettiva i loro terreni per l’ampliamento.",
      whyItMatters: "La Millander Au è ciò che resta di un paesaggio golenale che un tempo occupava l’intera piana fluviale da Bressanone ad Albes. Nel 1988 è stata salvata all’ultimo momento dall’uso come discarica di macerie e posta sotto tutela. Con fronti di maltempo sulla cresta alpina principale è una sosta vitale per gli uccelli migratori: qui vengono rilevate circa 130 specie all’anno, di cui 30–35 nidificanti. La particella vicina rinaturalizzata nel 2026 mostra quanto rapidamente i nuovi habitat vengano colonizzati.",
      municipality: "Bressanone",
      organization: "Stiftung Landschaft Südtirol",
      organizationAddress: "Casa Walther, Via Sciliar 1, 39100 Bolzano, Alto Adige",
      beforeAfter: {
        before: "/projects/millander-au-heute.webp",
        after: "/projects/millander-au-vision-v9.webp",
      afterScaleY: 1.108,
      afterAlignment: [
        { source: 0.022222, target: 0.000000 },
        { source: 0.124444, target: 0.111111 },
        { source: 0.224444, target: 0.222222 },
        { source: 0.276667, target: 0.277778 },
        { source: 0.326667, target: 0.333333 },
        { source: 0.424444, target: 0.444444 },
        { source: 0.527778, target: 0.555556 },
        { source: 0.625556, target: 0.666667 },
        { source: 0.680000, target: 0.722222 },
        { source: 0.727778, target: 0.777778 },
        { source: 0.860000, target: 0.888889 },
        { source: 1.000000, target: 1.000000 },
      ],
        beforeLabel: "Oggi",
        afterLabel: "Visione",
        caption: "La Millander Au oggi dall’alto e come visualizzazione dopo l’ampliamento previsto: stagni, prati umidi e siepi sull’ex frutteto."
      },
      gallery: [
        { src: "/projects/millander-au-erweiterung-before.webp", alt: "Stagno durante i lavori di ampliamento con escavatore", caption: "Ampliamento dello stagno esistente con la Stazione forestale di Bressanone nel gennaio 2025." },
        { src: "/projects/millander-au-erweiterung-after.webp", alt: "Stagno ampliato con vegetazione sulle sponde", caption: "La stessa area nel maggio 2025, pochi mesi dopo i lavori." },
        { src: "/projects/millander-au-parzelle-mai-2026.webp", alt: "Corso d’acqua a meandri sulla particella rinaturalizzata", caption: "La particella rinaturalizzata nel marzo 2026 con il nuovo corso d’acqua, due mesi dopo." },
        { src: "/projects/millander-au-hochwasser-2024.webp", alt: "Millander Au durante la piena dell’ottobre 2024", caption: "Piena nell’ottobre 2024: la golena assorbe acqua che altrimenti preme a valle." },
        { src: "/projects/millander-au-hecke.webp", alt: "Siepe in fiore lungo l’Unterrichterweg", caption: "Siepe lungo l’Unterrichterweg, sito di nidificazione e cibo autunnale per i passeriformi." },
        { src: "/projects/millander-au-zwergdommel.webp", alt: "Tarabusino nel canneto", caption: "Tarabusino nel canneto. Nel 2025 ha nidificato di nuovo nella golena per la prima volta da circa 30 anni.", credit: "Sepp Gamper" },
        { src: "/projects/millander-au-bekassine.webp", alt: "Beccaccino sulla riva", caption: "Beccaccino in cerca di cibo sulla riva, uno dei migratori che sostano qui.", credit: "Sepp Gamper" }
      ],
      impact: [
        { value: "4,5 ha", label: "biotopo esistente" },
        { value: "ca. 3 ha", label: "ampliamento previsto" },
        { value: "ca. 130", label: "specie di uccelli all’anno" },
        { value: "30–35", label: "specie nidificanti" }
      ],
      supportedBy: "Ufficio Natura – Provincia autonoma di Bolzano",
      monitoring: {
        species: "Uccelli migratori e nidificanti; ne beneficiano anche anfibi, libellule e altri insetti",
        surveys: "Osservazione ornitologica continua di AuRaum, hyla e AVK Südtirol",
        reporting: "Da definire",
        summary: "La lista annuale delle specie del biotopo e i rilievi sulla particella rinaturalizzata nel 2026 mostrano se i nuovi stagni, prati umidi e siepi raggiungono le specie target. La cadenza dei rapporti sarà concordata con il gruppo di lavoro."
      }
    },
    "meine-gemeinde-meine-natur": {
      title: "Il mio comune, la mia natura",
      organizationAddress: "c/o b*coop, Via Vintler 34, 39042 Bressanone",
      gallery: [
        { src: "/projects/meine-gemeinde-meine-natur-herde-herbst.webp", alt: "Un pastore osserva pecore e capre su un pendio in autunno", caption: "Pecore e capre al pascolo in autunno." },
        { src: "/projects/meine-gemeinde-meine-natur-muttner-pflege.webp", alt: "Tre persone lavorano con attrezzi su un pendio alberato", caption: "Interventi di cura a Muttner nel novembre 2026." },
        { src: "/projects/meine-gemeinde-meine-natur-trumbichl-bodentiere.webp", alt: "Barattoli con lente su un pannello illustrato sulla fauna del suolo", caption: "Alla scoperta della fauna del suolo a Trumbichl nel maggio 2026." },
        { src: "/projects/meine-gemeinde-meine-natur-mahd.webp", alt: "Vista oltre una falciatrice su un’area con erba alta, sullo sfondo lavora un’altra persona", caption: "Il prato umido ricco di specie viene falciato per contrastarne l’abbandono e far arretrare la tifa che lo sta invadendo." },
        { src: "/projects/meine-gemeinde-meine-natur-haufen-waldrand.webp", alt: "Cumulo di erba tagliata su un prato falciato al margine del bosco", caption: "Erba tagliata raccolta al margine del bosco." },
      ],
      summary: "Scoprire e curare i biotopi dietro casa: un gregge di pecore e capre mantiene aperti prati aridi e pascoli magri in Valle Isarco.",
      description: "Avviciniamo bambini e adulti all’importanza di questi habitat con attività in cui scoprono di persona la biodiversità del luogo. Conserviamo e promuoviamo la biodiversità collaborando con pastori e pastore professionisti che pascolano questi habitat con i loro animali secondo la tradizione. Dove necessario interveniamo a mano, per esempio rimuovendo arbusti e alberi, per recuperare un paesaggio culturale ricco di specie.",
      whyItMatters: "In quasi ogni località dell’Alto Adige si trovano habitat naturali e seminaturali che ospitano comunità rare e minacciate e sono perciò tutelati come biotopo o monumento naturale. Queste aree si trovano spesso nelle immediate vicinanze dei paesi e sono state create e mantenute dall’uomo, per lo più attraverso il pascolo guidato. Negli ultimi decenni il pascolo è però stato spesso abbandonato e questi habitat preziosi si stanno imboschendo. Un prato arido ricco di fiori e di insetti può così essere invaso da arbusti e alberi nel giro di pochi anni.",
      municipality: "Chiusa, Naz-Sciaves",
      sites: [
        { name: "Raier Moos (Rasa)", municipality: "Naz-Sciaves" },
        { name: "Gudon", municipality: "Chiusa" },
        { name: "Monastero di Sabiona", municipality: "Chiusa" }
      ],
      impact: [
        { value: "4", label: "prati e pascoli ricchi di specie" },
        { value: "30 + 10", label: "pecore e capre" },
        { value: "40+", label: "specie vegetali" },
        { value: "Animali rari", label: "molte specie animali rare" }
      ],
      supportedBy: "Ufficio Natura – Provincia autonoma di Bolzano",
      monitoring: {
        species: "Da definire",
        surveys: "Da definire",
        reporting: "Da definire",
        summary: "Il programma di monitoraggio sarà definito insieme all’organizzazione promotrice. Fino ad allora qui non compare alcun dato che non potrebbe essere mantenuto."
      }
    },
    "vorfahrt-fuer-den-igel": {
      title: "Precedenza al riccio",
      organizationAddress: "c/o b*coop, Via Vintler 34, 39042 Bressanone",
      summary: "Un progetto per la tutela e lo studio del nostro vicino selvatico: rilievi sulla popolazione, una campagna di sensibilizzazione e «strade dei ricci» che collegano i giardini.",
      description: "Verifichiamo se il riccio orientale è presente anche in Alto Adige e dove passa il limite del suo areale. Allo stesso tempo, con un’ampia campagna richiamiamo l’attenzione sul riccio e sul suo habitat: con attività di citizen science, laboratori, media analogici e digitali e idee creative per raggiungere quante più persone possibile. E agiamo in concreto: le «strade dei ricci» collegano giardini e altri habitat perché il riccio possa muoversi liberamente, e le scuole amiche del riccio gli offrono ulteriore spazio. Ne beneficiano anche molte altre specie: come specie ombrello, il riccio porta con sé numerose altre piante e animali.",
      whyItMatters: "Il riccio è molto amato, ma in Alto Adige sembra diventare sempre più raro. Finora però non è possibile dimostrarlo: sulle popolazioni locali mancano dati concreti. Con rilevamenti mirati e standardizzati vogliamo colmare questa lacuna e risolvere un enigma affascinante: in Alto Adige vivono entrambe le specie europee di riccio? Oltre al riccio europeo (Erinaceus europaeus), diffuso in tutta Europa, qui è atteso anche il riccio orientale (Erinaceus roumanicus), già documentato nei Paesi e nelle regioni confinanti a est.",
      municipality: "In tutto l’Alto Adige",
      impact: [
        { value: "1", label: "possibile nuova specie di mammifero per l’Alto Adige" },
        { value: "50+", label: "scuole amiche del riccio" },
        { value: "50+", label: "«strade dei ricci»" },
        { value: "Specie ombrello", label: "chi protegge il riccio favorisce molte altre specie" }
      ],
      supportedBy: "Ufficio Natura – Provincia autonoma di Bolzano",
      monitoring: {
        species: "Riccio europeo occidentale e riccio orientale; ne beneficiano anche micromammiferi, insetti e lombrichi",
        surveys: "Rilievi standardizzati della popolazione, integrati da segnalazioni di citizen science",
        reporting: "Da definire",
        summary: "I rilievi forniranno per la prima volta dati attendibili sulla popolazione di ricci e mostreranno se e dove in Alto Adige passi il limite di areale tra le due specie. La cadenza dei rapporti sarà definita insieme all’organizzazione promotrice."
      }
    }
  },
  en: {
    "streuobstweide-und-hecken": {
      title: "Orchard pasture and living hedgerows",
      summary: "A flower-rich pasture with heritage fruit trees and a 150-metre hedgerow is planned at the Hirtenkultur Südtirol association’s base.",
      description: "Verein Hirtenkultur Südtirol VFG is one of the organisations behind the project. Plans for its site include at least 20 heritage fruit trees and a 150-metre hedgerow with a variety of shrubs. Low-intensity grazing will keep the pasture open and allow a range of flowers to grow. The hedgerow will provide nesting sites for birds and shelter for small mammals. Flowers in the pasture and on the shrubs will provide food for insects.",
      municipality: "South Tyrol",
      sites: [{ name: "Hirtenkultur Südtirol association’s base", municipality: "South Tyrol" }],
      imageCaption: "Vision for the planned orchard pasture",
      beforeAfter: {
        before: "/projects/streuobstweide-vorher.webp",
        after: "/projects/streuobstweide-planung.webp",
        beforeLabel: "Before",
        afterLabel: "Vision",
        caption: "The photo on the left shows the pasture today. The AI-generated visualisation on the right shows the planned orchard pasture and hedgerow."
      },
      whyItMatters: "Traditional orchard meadows and pastures were an important part of South Tyrol’s low-intensity farming landscape. Fruit trees and grazing animals shared the same land, and hedgerows divided the pastures. By reviving this practice, the project helps preserve heritage fruit varieties and brings together several habitats on one site, from trees and shrubs to flower-rich grassland.",
      impact: [
        { value: "150 m", label: "of hedgerow with a variety of shrubs" },
        { value: "20+", label: "heritage fruit trees" },
        { value: "Flower diversity", label: "in a low-intensity pasture" },
        { value: "Habitat", label: "for birds, small mammals and insects" }
      ],
      monitoring: {
        species: "Birds, small mammals, insects and flowering plants",
        surveys: "To be decided",
        reporting: "To be decided",
        summary: "The next planning phase will establish how to document the development of the pasture and hedgerow."
      }
    },
    "frangarter-moeser": {
      title: "Stepping-stone habitats in the Adige Valley",
      summary: "One hectare of fallow orchard land is to become a wetland: a new island of nature in the Adige Valley and a first step towards a network of connected habitats.",
      description: "Stiftung Landschaft Südtirol intends to purchase a plot for sale in the Adige Valley, currently without fruit trees. The aim is to secure this hectare for nature in the long term and develop it into a wetland, with official protection as a biotope to follow. Three design approaches place different emphasis on open water, riparian woodland or wet meadow. The final mix of habitats will be developed with the nature conservation authority and specialists, based on the water regime and ecological suitability. A possible connection to existing water ditches will also be assessed. The project is intended to launch a series of further stepping-stone habitats in the Adige Valley, in keeping with the EU Nature Restoration Regulation, which entered into force on 18 August 2024.",
      municipality: "Frangart, Eppan",
      organizationAddress: "Waltherhaus, Schlernstraße 1, 39100 Bolzano, South Tyrol",
      imageCaption: "Design vision · The final plan is still open.",
      whyItMatters: "Semi-natural wetland habitats have become scarce on the intensively farmed valley floor. Here, even one hectare can offer valuable refuge and connections between remaining habitats. According to the project information, groundwater levels on the site are high; fruit growing sometimes requires substantial raising of the ground with imported soil. Restoration instead works with the wet conditions and returns space to part of the former wetland landscape. Depending on the design, amphibians, dragonflies, other insects and wetland plants could benefit. The site is also intended to offer migrating birds an additional resting and feeding place along the Jaufen migration route. Adjoining land already owned by the foundation creates an opportunity to develop connected natural habitat. Purchasing the site provides a long-term basis for this; management agreed with specialists should maintain its diversity.",
      impact: [
        { value: "1 ha", label: "of land for a planned wetland" },
        { value: "3", label: "design approaches to assess with specialists" },
        { value: "Connectivity", label: "connection to water ditches as a goal" },
        { value: "First step", label: "towards further stepping-stone habitats in the Adige Valley" }
      ],
      monitoring: {
        species: "Potential target groups: amphibians, dragonflies, other insects, wetland vegetation, migrating and breeding birds; site surveys still needed",
        surveys: "To be defined with the nature conservation authority and specialists",
        reporting: "To be defined",
        summary: "A monitoring programme will be developed during specialist planning to track habitat development and use by wildlife and plants. Species records and measurable development targets still need to be established."
      }
    },
    "widumwiese-kiens": {
      title: "Widum Garden Nature Oasis, Kiens",
      summary: "The meadow beside the parish house will be enhanced ecologically to create habitat for birds, hedgehogs, amphibians, insects and other wildlife.",
      organization: "To be clarified",
      beforeAfter: {
        before: "/projects/widumwiese-kiens-heute.webp",
        after: "/projects/widumwiese-kiens-vision.webp",
        beforeLabel: "Today",
        afterLabel: "Vision",
        caption:
          "The meadow beside the parish house today from the air and as a visualisation after the planned enhancement: hedge, pond, insect paradise and wild corner."
      },
      whyItMatters: "The parish house in Kiens sits in an idyllic spot on the edge of the village, close to fields and woodland. Its large garden is a hay meadow with several tall apple trees of old varieties and a hedge made up mainly of non-native shrubs. This area offers considerable potential for straightforward yet ecologically valuable improvements in a place where development and intensive land use have left little space for nature.",
      description: "Small but effective measures will enhance the area ecologically. Several additional apple trees will be planted, non-native shrubs removed and native shrubs planted in a double row. A small pond, an insect habitat with an area for wild bees, and a wild corner for hedgehogs and other wildlife will be created. The new hedge will provide food and nesting sites for birds. The small pond will create habitat for dragonflies, amphibians and other aquatic organisms. Through this project we fulfil the diocese’s call to preserve and nurture creation.",
      impact: [
        { value: "2,700 m²", label: "nature oasis in the parish garden" },
        { value: "45 m", label: "hedge for birds and small mammals" },
        { value: "50 m²", label: "insect paradise with a wild bee island" },
        { value: "40 m²", label: "wild corner for hedgehogs & co." },
        { value: "1", label: "pond for aquatic wildlife" }
      ],
      monitoring: {
        species: "Birds, hedgehogs, amphibians, dragonflies, wild bees and other insects",
        surveys: "To be defined",
        reporting: "To be defined",
        summary: "The monitoring programme will be defined during further project planning."
      }
    },
    "millander-au-erweiterung": {
      title: "Millander Au – Expansion",
      summary: "The Millander Au near Brixen is to grow by a former apple orchard: pond, wet meadow and hedgerows for around 130 bird species a year.",
      description: "North of the existing 4.5-hectare reserve lies a former intensively farmed apple orchard. It is to become a large reed-fringed pond, a wet meadow that floods at high water, strips of hedgerow, alder islands and a meandering watercourse. Steep banks of clay and sand will give bee-eaters, sand martins and kingfishers nesting burrows; an observation tower on the Eisack embankment, a viewing screen and a hide will open the reserve to visitors without disturbing it. Further landowners have offered their plots for the expansion.",
      whyItMatters: "The Millander Au is what remains of a floodplain that once covered the entire river landscape from Brixen to Albeins. In 1988 it was saved at the last moment from becoming a rubble dump and placed under protection. When bad weather sits over the main Alpine ridge it is a vital stopover for migrating birds: around 130 species are recorded here each year, 30 to 35 of which breed in the reserve. The neighbouring plot restored in 2026 shows how quickly new habitats are taken up.",
      municipality: "Brixen",
      organization: "Stiftung Landschaft Südtirol",
      organizationAddress: "Waltherhaus, Schlernstraße 1, 39100 Bolzano / Bozen, South Tyrol",
      beforeAfter: {
        before: "/projects/millander-au-heute.webp",
        after: "/projects/millander-au-vision-v9.webp",
      afterScaleY: 1.108,
      afterAlignment: [
        { source: 0.022222, target: 0.000000 },
        { source: 0.124444, target: 0.111111 },
        { source: 0.224444, target: 0.222222 },
        { source: 0.276667, target: 0.277778 },
        { source: 0.326667, target: 0.333333 },
        { source: 0.424444, target: 0.444444 },
        { source: 0.527778, target: 0.555556 },
        { source: 0.625556, target: 0.666667 },
        { source: 0.680000, target: 0.722222 },
        { source: 0.727778, target: 0.777778 },
        { source: 0.860000, target: 0.888889 },
        { source: 1.000000, target: 1.000000 },
      ],
        beforeLabel: "Today",
        afterLabel: "Vision",
        caption: "The Millander Au today from the air and as a visualisation after the planned expansion: ponds, wet meadows and hedges on the former apple orchard."
      },
      gallery: [
        { src: "/projects/millander-au-erweiterung-before.webp", alt: "Pond during expansion works with an excavator", caption: "Expansion of the existing pond with the Brixen forestry station in January 2025." },
        { src: "/projects/millander-au-erweiterung-after.webp", alt: "Expanded pond with vegetated banks", caption: "The same area in May 2025, a few months after the works." },
        { src: "/projects/millander-au-parzelle-mai-2026.webp", alt: "Meandering watercourse on the restored plot", caption: "The plot restored in March 2026 with its new watercourse, two months later." },
        { src: "/projects/millander-au-hochwasser-2024.webp", alt: "Millander Au during the October 2024 flood", caption: "High water in October 2024: the floodplain takes up water that would otherwise push downstream." },
        { src: "/projects/millander-au-hecke.webp", alt: "Flowering hedgerow along the Unterrichterweg", caption: "Hedgerow along the Unterrichterweg, nesting site and autumn food for songbirds." },
        { src: "/projects/millander-au-zwergdommel.webp", alt: "Little bittern in the reeds", caption: "Little bittern in the reeds. In 2025 it bred in the reserve again for the first time in around 30 years.", credit: "Sepp Gamper" },
        { src: "/projects/millander-au-bekassine.webp", alt: "Common snipe on the bank", caption: "Common snipe feeding on the bank, one of the migrants that rest here.", credit: "Sepp Gamper" }
      ],
      impact: [
        { value: "4.5 ha", label: "existing reserve" },
        { value: "approx. 3 ha", label: "planned expansion" },
        { value: "approx. 130", label: "bird species per year" },
        { value: "30–35", label: "breeding species" }
      ],
      supportedBy: "Nature Office – Autonomous Province of Bolzano",
      monitoring: {
        species: "Migrating and breeding birds; amphibians, dragonflies and other insects also benefit",
        surveys: "Ongoing bird monitoring by AuRaum, hyla and AVK Südtirol",
        reporting: "To be defined",
        summary: "The reserve’s annual species list and the records from the plot restored in 2026 show whether the new ponds, wet meadows and hedgerows reach the target species. The reporting cycle is still to be agreed with the working group."
      }
    },
    "meine-gemeinde-meine-natur": {
      title: "My municipality, my nature",
      gallery: [
        { src: "/projects/meine-gemeinde-meine-natur-herde-herbst.webp", alt: "A shepherd watches sheep and goats on an autumn hillside", caption: "Sheep and goats grazing in autumn." },
        { src: "/projects/meine-gemeinde-meine-natur-muttner-pflege.webp", alt: "Three people work with tools on a wooded slope", caption: "Habitat management at Muttner in November 2026." },
        { src: "/projects/meine-gemeinde-meine-natur-trumbichl-bodentiere.webp", alt: "Magnifying pots on an illustrated guide to soil animals", caption: "Discovering soil animals at Trumbichl in May 2026." },
        { src: "/projects/meine-gemeinde-meine-natur-mahd.webp", alt: "View over a mower onto a patch of tall vegetation, with another person working in the background", caption: "The species-rich fen meadow is mown to slow its abandonment and push back the encroaching bulrush." },
        { src: "/projects/meine-gemeinde-meine-natur-haufen-waldrand.webp", alt: "A pile of cuttings on a mown meadow at the woodland edge", caption: "Cuttings gathered at the woodland edge." },
      ],
      summary: "Discovering and caring for the biotopes on our doorstep: a flock of sheep and goats keeps dry grasslands and poor pastures in the Eisack Valley open.",
      description: "We bring the importance of these habitats closer to children and adults alike through activities in which they discover the habitat’s biodiversity for themselves. We preserve and promote biodiversity by working with professional shepherds who graze these habitats with their livestock in the traditional way. Where necessary, we carry out management work by hand, such as removing shrubs and trees, to restore species-rich cultural landscape.",
      whyItMatters: "In almost every village in South Tyrol there are natural and semi-natural habitats that harbour rare and endangered communities and are therefore protected as biotopes or natural monuments. These areas often lie right next to the settlements and were mostly created and maintained by people through managed grazing. Over recent decades grazing has frequently been abandoned, and these valuable habitats are turning to scrub. A flower-rich dry grassland full of insects can be overgrown by shrubs and trees within a few years.",
      municipality: "Klausen, Natz-Schabs",
      sites: [
        { name: "Raier Moos", municipality: "Natz-Schabs" },
        { name: "Gufidaun", municipality: "Klausen" },
        { name: "Säben Abbey", municipality: "Klausen" }
      ],
      impact: [
        { value: "4", label: "species-rich meadows and pastures" },
        { value: "30 + 10", label: "sheep and goats" },
        { value: "40+", label: "plant species" },
        { value: "Rare animals", label: "many rare animal species" }
      ],
      supportedBy: "Nature Office – Autonomous Province of Bolzano",
      monitoring: {
        species: "To be defined",
        surveys: "To be defined",
        reporting: "To be defined",
        summary: "The monitoring programme will be defined together with the lead organisation. Until then, no figure appears here that could not be upheld later."
      }
    },
    "vorfahrt-fuer-den-igel": {
      title: "Right of way for the hedgehog",
      summary: "A project to protect and study our wild neighbour: population surveys, an awareness campaign, and connected hedgehog highways between gardens.",
      description: "We are finding out whether the northern white-breasted hedgehog also occurs in South Tyrol and where the edge of its range lies. At the same time, a broad campaign draws attention to the hedgehog and its habitat: citizen science activities, workshops, analogue and digital media and creative ideas that reach as many people as possible. And we take concrete action: hedgehog highways link gardens and other habitats so the hedgehog can move freely, and hedgehog-friendly schools give it additional space. Many other species benefit too, because as an umbrella species the hedgehog brings numerous other plants and animals along with it.",
      whyItMatters: "The hedgehog is much loved, yet it seems to be getting rarer in South Tyrol. So far this cannot be proven: there are no concrete data on local populations. With targeted, standardised surveys we want to close this gap and solve an intriguing puzzle along the way: do both European hedgehog species live in South Tyrol? Besides the European hedgehog (Erinaceus europaeus), widespread across Europe, the northern white-breasted hedgehog (Erinaceus roumanicus) is also expected here, as it has already been recorded in neighbouring countries and regions to the east.",
      municipality: "South Tyrol-wide",
      impact: [
        { value: "1", label: "possible new mammal species for South Tyrol" },
        { value: "50+", label: "hedgehog-friendly schools" },
        { value: "50+", label: "hedgehog highways" },
        { value: "Umbrella species", label: "protecting the hedgehog benefits many other species" }
      ],
      supportedBy: "Nature Office – Autonomous Province of Bolzano",
      monitoring: {
        species: "European and northern white-breasted hedgehog; small mammals, insects and earthworms benefit alongside them",
        surveys: "Standardised population surveys, complemented by citizen science records",
        reporting: "To be defined",
        summary: "The surveys will provide the first reliable figures on the hedgehog population and show whether and where the range boundary between the two species runs in South Tyrol. The reporting cycle will be defined together with the lead organisation."
      }
    }
  }
};

/** Projekte mit eigener Detailseite; „demnächst“ erscheint nur als Kachel ohne Link. */
export const projectsWithDetailPage = projects.filter((project) => !project.comingSoon);

export function getProjects(locale: Locale): Project[] {
  if (locale === "de") return projects;
  return projects.map((project) => ({ ...project, ...projectTranslations[locale][project.slug] }));
}

export function toProjectCardData(project: Project): ProjectCardData {
  return {
    slug: project.slug,
    title: project.title,
    summary: project.summary,
    categoryIds: project.categoryIds,
    status: project.status,
    municipality: project.municipality,
    organization: project.organization,
    image: project.image,
    imageCaption: project.imageCaption,
    mainSponsor: project.mainSponsor,
    comingSoon: project.comingSoon,
    additionalSponsorCount: project.otherSponsors?.length ?? 0
  };
}

/** Nur Felder, die Filter und Karten im Client tatsächlich benötigen. */
export function getProjectListItems(locale: Locale): ProjectListItem[] {
  return getProjects(locale).map((project) => ({
    ...toProjectCardData(project),
    goal: project.goal,
    funded: project.funded
  }));
}
