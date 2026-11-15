// Rendert das Kopfzeilen-Logo, das Vorschaubild für geteilte Links und die Favicons aus der Vektor-Hülle
// `assets-source/logo/balance-logo-harmonized.svg`. Die Hülle bettet ein PNG
// ein und wiegt rund 500 kB; ausgeliefert werden deshalb nur die hier erzeugten
// kleinen Rasterfassungen.
//
//   node scripts/build-logo-web.mjs
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const source = "assets-source/logo/balance-logo-harmonized.svg";
// viewBox der Hülle: 1280 × 610. Der Schmetterling liegt rechts oben.
const VIEW = { width: 1280, height: 610 };
const BUTTERFLY = { left: 700, top: 0, width: 520, height: 300 };

async function render(width) {
  const density = (72 * width) / VIEW.width;
  return sharp(source, { density }).resize({ width }).png().toBuffer();
}

// Kopfzeile: 112 CSS-Pixel breit, also 448 px für 4-fache Pixeldichte.
const header = await render(448);
await sharp(header).webp({ quality: 90, alphaQuality: 100, effort: 6 }).toFile("public/balance-logo.webp");

// Icons: der Schmetterling allein, auf Papierweiß, damit er auch auf dunklen
// Tab-Leisten und als Apple-Touch-Icon lesbar bleibt.
const large = await render(VIEW.width * 2);
const region = sharp(large).extract({
  left: BUTTERFLY.left * 2,
  top: BUTTERFLY.top * 2,
  width: BUTTERFLY.width * 2,
  height: BUTTERFLY.height * 2
});
// Eigene Bounding-Box über deckende Pixel: `trim()` lässt sich von einzelnen
// halbtransparenten Randpixeln der Vorlage täuschen.
const { data, info } = await region.clone().raw().toBuffer({ resolveWithObject: true });
const box = { left: info.width, top: info.height, right: 0, bottom: 0 };
for (let y = 0; y < info.height; y += 1) {
  for (let x = 0; x < info.width; x += 1) {
    if (data[(y * info.width + x) * info.channels + 3] < 128) continue;
    box.left = Math.min(box.left, x);
    box.right = Math.max(box.right, x);
    box.top = Math.min(box.top, y);
    box.bottom = Math.max(box.bottom, y);
  }
}
const butterfly = await sharp(await region.png().toBuffer())
  .extract({ left: box.left, top: box.top, width: box.right - box.left + 1, height: box.bottom - box.top + 1 })
  .toBuffer();

async function icon(size, file, padding) {
  const inner = Math.round(size * (1 - padding * 2));
  const mark = await sharp(butterfly)
    .resize({ width: inner, height: inner, fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: "#ffffff" } })
    .composite([{ input: mark, gravity: "centre" }])
    .png({ compressionLevel: 9 })
    .toFile(file);
}

// Vorschaubild für geteilte Links (Open Graph): Logo auf Bergpapier, 1200 × 630.
const social = await render(720);
await sharp({ create: { width: 1200, height: 630, channels: 4, background: "#f7f6f0" } })
  .composite([{ input: social, gravity: "centre" }])
  .png({ compressionLevel: 9, palette: true })
  .toFile("public/og-default.png");

await mkdir("src/app", { recursive: true });
await icon(96, "src/app/icon.png", 0.08);
await icon(180, "src/app/apple-icon.png", 0.14);
