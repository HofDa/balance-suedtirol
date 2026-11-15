import { Newsreader, Public_Sans } from "next/font/google";

/**
 * Beide Schriften werden zur Bauzeit heruntergeladen und als woff2 aus dem
 * eigenen Ursprung ausgeliefert. Zur Laufzeit gibt es keinen externen Host.
 *
 * `subsets` bestimmt nur, welche Dateien vorab geladen werden. Die Texte der
 * drei Sprachen kommen mit `latin` aus; `latin-ext` bleibt als @font-face
 * erhalten und wird erst geholt, wenn ein Zeichen daraus tatsächlich vorkommt
 * (etwa ein Name mit č oder ő). Das halbiert die Schrift-Preloads je Seite.
 */

/** Display: die gewachsene Stimme. Nur Hero und Abschnittsüberschriften. */
export const fontDisplay = Newsreader({
  subsets: ["latin"],
  // `.font-display` uses 600 throughout the interface; no italic display text
  // is rendered, so additional variants would only add font payload.
  weight: "600",
  style: "normal",
  display: "swap",
  variable: "--font-display",
  adjustFontFallback: true
});

/** Arbeit und Oberfläche: gemessen, mit echten Tabellenziffern. */
export const fontSans = Public_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-sans",
  adjustFontFallback: true
});

export const fontVariables = `${fontDisplay.variable} ${fontSans.variable}`;
