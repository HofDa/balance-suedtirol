import type { Metadata } from "next";
import { NotFoundContent } from "@/components/layout/not-found-content";
import { fontVariables } from "@/config/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 | b*alance",
  robots: { index: false, follow: true }
};

/**
 * Adressen außerhalb von `/de`, `/it` und `/en` treffen kein Layout, denn das
 * Root-Layout liegt unter `[locale]`. Diese Datei bringt deshalb `html` und
 * `body` selbst mit; der statische Export schreibt sie als `404.html`.
 */
export default function GlobalNotFound() {
  return (
    <html lang="de" className={fontVariables}>
      <body>
        <main>
          <NotFoundContent showLogo />
        </main>
      </body>
    </html>
  );
}
