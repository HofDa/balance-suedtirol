import Image from "next/image";
import { heroImage } from "@/config/hero";
import { withBasePath } from "@/lib/public-path";

/**
 * Server-rendered hero image. The restrained CSS scale preserves depth without
 * shipping a scroll-animation runtime on the landing page.
 */
export function HeroBackdrop() {
  return (
    <div className="absolute inset-x-0 top-0 -z-20 h-[var(--hero-photo-height)] overflow-hidden lg:h-full" aria-hidden="true">
      <div className="absolute inset-0 lg:left-[26%]">
        <Image
          src={withBasePath(heroImage.src)}
          alt=""
          fill
          priority
          // Das Bild füllt seinen Rahmen per „cover“ und ist dabei oft breiter als
          // der Rahmen selbst – auf dem Handy rund 1,7-mal so breit wie der
          // Bildschirm. Mit „74vw“ bzw. „100vw“ lud der Browser eine zu kleine
          // Fassung und skalierte sie unscharf hoch.
          sizes="(min-width: 640px) 100vw, 170vw"
          placeholder="blur"
          blurDataURL={heroImage.blurDataURL}
          className="hero-image object-cover object-[46%_42%] lg:object-[8%_center]"
        />
      </div>

      {/* Der Verlauf läuft vom Dunkelgrün der Marke weich ins Foto aus und
          endet vor den Blüten. */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_45%,var(--hero-ground)_100%)] lg:bg-[linear-gradient(to_right,var(--hero-ground)_28%,rgba(24,50,41,0.88)_40%,rgba(24,50,41,0.5)_52%,rgba(24,50,41,0)_68%)]" />
    </div>
  );
}
