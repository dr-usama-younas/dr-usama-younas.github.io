import { MapArt } from "@/components/art/MapArt";
import { PinIcon } from "@/components/art/icons";
import { Button } from "@/components/ui/button";
import { fullAddress, practice } from "@/lib/practice";
import { qrMap } from "@/lib/qr-map";
import { cn } from "@/lib/utils";

/** The QR code that opens the clinic on Google Maps. Dark on white with its quiet margin, so any phone camera reads it. */
export function MapQr({ className }: { className?: string }) {
  const full = qrMap.size + 8;
  return (
    <svg viewBox={`-4 -4 ${full} ${full}`} role="img" aria-label="QR code that opens the clinic on Google Maps" shapeRendering="crispEdges" className={cn("block size-full", className)}>
      <rect x="-4" y="-4" width={full} height={full} className="fill-bg" />
      <path d={qrMap.path} className="fill-fg" />
    </svg>
  );
}

/**
 * Where the clinic is: a drawn route and pin, the address and hours, one button that opens Google Maps,
 * and a QR code for anyone reading this on a computer. Light card, so it sits on dark or light pages.
 */
export function MapCard({ className, headingLevel = 2 }: { className?: string; headingLevel?: 2 | 3 }) {
  const Heading = `h${headingLevel}` as const;
  return (
    <section aria-labelledby="map-card-heading" className={cn("map-card overflow-hidden rounded-xl bg-bg text-fg shadow-lg [--color-focus:var(--color-accent)]", className)}>
      <MapArt />
      <div className="p-5">
        <Heading id="map-card-heading" className="font-display text-xl font-semibold tracking-tight">
          Visit the clinic
        </Heading>
        <address className="mt-2 text-base not-italic leading-relaxed">{fullAddress.replace(/, Pakistan$/, "")}</address>
        <p className="mt-1 text-base text-muted tabular-nums">{practice.hoursLabel}</p>

        <div className="mt-4 border-t border-line pt-4">
          <div className="hidden items-center gap-4 sm:flex">
            <a
              href={practice.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open the clinic in Google Maps"
              className="block size-24 shrink-0 overflow-hidden rounded-lg border border-line transition-transform duration-(--duration-fast) ease-out hover:scale-[1.03]"
            >
              <MapQr />
            </a>
            <p className="max-w-[22ch] text-sm text-muted">Scan with your phone camera to open the map there.</p>
          </div>
          <Button asChild size="lg" className="w-full sm:mt-4">
            <a href={practice.mapsUrl} target="_blank" rel="noopener noreferrer">
              <PinIcon /> Open in Google Maps
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
