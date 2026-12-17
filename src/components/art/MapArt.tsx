/*
 * A small drawn map for the clinic card: city blocks, a park, the road in, and the pin. It is an
 * illustration of arriving, not a survey: it shows no real street names. As the card scrolls into
 * view the route draws itself and the pin drops onto the clinic (see .map-route and .map-pin in index.css).
 * Decorative: the address and the real map link are beside it.
 */
import { cn } from "@/lib/utils";

const blocks: [number, number, number, number][] = [
  [92, 8, 64, 44], [170, 8, 58, 44], [242, 8, 50, 44], [306, 8, 46, 44],
  [8, 66, 104, 34], [126, 66, 70, 34], [210, 66, 56, 34], [280, 66, 72, 34],
  [8, 112, 74, 30], [96, 112, 88, 30], [198, 112, 60, 30], [272, 112, 80, 30],
];

export function MapArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 140" preserveAspectRatio="xMidYMid slice" className={cn("art block w-full", className)} fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="360" height="140" className="fill-accent-soft" />
      {blocks.map(([x, y, w, h]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx="7" className="fill-bg" />
      ))}
      {/* the park */}
      <rect x="8" y="8" width="70" height="44" rx="7" className="fill-secondary-soft" />
      <circle cx="26" cy="26" r="7" className="fill-secondary" />
      <circle cx="47" cy="37" r="6" className="fill-secondary" />
      <circle cx="62" cy="21" r="5" className="fill-secondary" />

      {/* the way in */}
      <path className="map-route stroke-accent" pathLength="1" strokeWidth="4.500" d="M20 106H119V59H235V50" />
      <circle cx="20" cy="106" r="5.500" className="fill-bg stroke-fg" strokeWidth="2.600" />

      {/* the clinic */}
      <ellipse cx="235" cy="52" rx="9" ry="3" className="fill-fg" opacity="0.18" />
      <g className="map-pin">
        <g className="map-pin-hop">
          <path d="M235 52C223 41 217 34 217 25a18 18 0 0 1 36 0c0 9-6 16-18 27Z" className="fill-coral stroke-fg" strokeWidth="2.600" />
          <path d="M235 38c-6-4-9-7-9-10.500a4.600 4.600 0 0 1 9-1.800a4.600 4.600 0 0 1 9 1.800c0 3.500-3 6.500-9 10.500Z" className="fill-bg" stroke="none" />
        </g>
      </g>
    </svg>
  );
}
