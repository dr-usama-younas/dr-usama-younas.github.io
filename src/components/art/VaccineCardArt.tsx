/* A drawing of a child's vaccination card with its stamps, the polio dropper and a syringe. Decorative. */
import { cn } from "@/lib/utils";

const rows = [
  { label: "Birth", done: true },
  { label: "6 weeks", done: true },
  { label: "10 weeks", done: true },
  { label: "14 weeks", done: true },
  { label: "9 months", done: false },
  { label: "15 months", done: false },
];

export function VaccineCardArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 440 360" className={cn("art w-full", className)} fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <g transform="rotate(-4 190 180)">
        <rect x="44" y="30" width="290" height="304" rx="18" className="fill-accent-soft" />
        <rect x="56" y="20" width="290" height="304" rx="18" className="fill-bg stroke-fg" strokeWidth="3" />
        <path d="M56 78V38a18 18 0 0 1 18-18h254a18 18 0 0 1 18 18v40Z" className="fill-accent stroke-fg" strokeWidth="3" />
        <path d="M94 63c-10-6-15-11-15-17a8.500 8.500 0 0 1 15-4.500a8.500 8.500 0 0 1 15 4.500c0 6-5 11-15 17Z" className="fill-sun" />
        <path d="M124 43h116M124 57h72" className="stroke-accent-fg" strokeWidth="6" />
        {rows.map((row, i) => (
          <g key={row.label} transform={`translate(0 ${96 + i * 37})`}>
            <path d="M76 28h250" className="stroke-line" strokeWidth="2" />
            <text x="78" y="17" className="fill-fg font-sans text-base font-semibold">
              {row.label}
            </text>
            <path d="M184 14h70" className="stroke-line" strokeWidth="5" />
            {row.done ? (
              <g className="art-stamp" style={{ animationDelay: `${300 + i * 180}ms` }} transform="rotate(-8 298 12)">
                <circle cx="298" cy="12" r="13" className="fill-secondary-soft stroke-secondary" strokeWidth="2.6" />
                <path d="M292 12l4.500 4.500 8-9" className="stroke-secondary" strokeWidth="3" />
              </g>
            ) : (
              <circle cx="298" cy="12" r="13" className="stroke-muted" strokeWidth="2" strokeDasharray="4 5" />
            )}
          </g>
        ))}
      </g>
      {/* oral polio drops */}
      <g className="art-bob">
        <path d="M366 190h34v22h-34Z" className="fill-coral stroke-fg" strokeWidth="3" />
        <path d="M376 190l3-30h8l3 30Z" className="fill-bg stroke-fg" strokeWidth="3" />
        <rect x="356" y="212" width="54" height="104" rx="14" className="fill-bg stroke-fg" strokeWidth="3" />
        <path d="M356 246h54v40h-54Z" className="fill-sun stroke-fg" strokeWidth="3" />
        <path d="M383 122c6 8 11 14 11 20a11 11 0 0 1-22 0c0-6 5-12 11-20Z" className="fill-sun stroke-fg" strokeWidth="3" />
      </g>
    </svg>
  );
}
