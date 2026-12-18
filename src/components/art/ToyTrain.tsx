/*
 * A wooden toy train, the kind on a paediatric waiting-room floor: blocks, a teddy and a giraffe
 * riding along. It closes each opening band and sits above the footer, and rolls as the page scrolls.
 * Decorative.
 */
import { cn } from "@/lib/utils";

function Wheel({ x, r = 10 }: { x: number; r?: number }) {
  return (
    <g className="train-wheel">
      <circle cx={x} cy={88 - r} r={r} className="fill-fg" />
      <circle cx={x} cy={88 - r} r={r * 0.34} className="fill-sun" />
      <path d={`M${x} ${88 - r * 1.34}v${-r * 0.34}`} className="stroke-bg" strokeWidth="2.4" />
    </g>
  );
}

function Block({ x, y, tone, letter }: { x: number; y: number; tone: string; letter: string }) {
  return (
    <g>
      <rect x={x} y={y} width="28" height="28" rx="5" className={cn("stroke-fg", tone)} strokeWidth="2.4" />
      <text x={x + 14} y={y + 15} textAnchor="middle" dominantBaseline="central" className="fill-fg font-display text-lg font-bold" stroke="none">
        {letter}
      </text>
    </g>
  );
}

export function ToyTrain({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 -18 1440 118"
      preserveAspectRatio="xMidYMax slice"
      className={cn("pointer-events-none block h-[max(5.5rem,8.2vw)] w-full overflow-hidden", className)}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* rails and sleepers */}
      {Array.from({ length: 58 }, (_, i) => (
        <rect key={i} x={i * 25 + 6} y="89" width="10" height="7" rx="2" className="fill-surface-2" />
      ))}
      <path d="M0 89h1440" className="stroke-muted" strokeWidth="2.5" />

      <g className="train-run">
        <path d="M596 68h24M724 68h24M848 68h18" className="stroke-fg" strokeWidth="3" />

        {/* carriage: giraffe */}
        <g>
          <path d="M536 62V30c0-4 2-6 2-10c0-8 8-12 14-8c6-2 14 0 15 6c1 5-4 8-9 8c-4 0-6 2-6 6v30Z" className="fill-sun stroke-fg" strokeWidth="2.4" />
          <path d="M540 12l-3-7M549 11l2-7" className="stroke-fg" strokeWidth="2.4" />
          <path d="M546 18h.5" className="stroke-fg" strokeWidth="3.6" />
          <circle cx="544" cy="34" r="3" className="fill-coral" />
          <circle cx="549" cy="47" r="3.500" className="fill-coral" />
          <circle cx="542" cy="55" r="2.500" className="fill-coral" />
          <rect x="492" y="56" width="104" height="20" rx="7" className="fill-accent stroke-fg" strokeWidth="2.4" />
          <Wheel x={514} />
          <Wheel x={574} />
        </g>

        {/* carriage: teddy */}
        <g className="stroke-fg" strokeWidth="2.4">
          <circle cx="655" cy="17" r="7" className="fill-skin" />
          <circle cx="683" cy="17" r="7" className="fill-skin" />
          <circle cx="669" cy="29" r="17" className="fill-skin" />
          <ellipse cx="669" cy="35" rx="8" ry="6" className="fill-bg" />
          <path d="M662 25h.5M676 25h.5" strokeWidth="3.6" />
          <path d="M666 33h6l-3 3Z" className="fill-fg" />
          <rect x="650" y="43" width="38" height="18" rx="9" className="fill-skin" />
          <rect x="620" y="56" width="104" height="20" rx="7" className="fill-secondary" />
          <Wheel x={642} />
          <Wheel x={702} />
        </g>

        {/* carriage: blocks */}
        <g>
          <Block x={756} y={28} tone="fill-coral" letter="A" />
          <Block x={786} y={28} tone="fill-accent-soft" letter="B" />
          <Block x={771} y={0} tone="fill-sun" letter="C" />
          <rect x="744" y="56" width="104" height="20" rx="7" className="fill-sun stroke-fg" strokeWidth="2.4" />
          <Wheel x={766} />
          <Wheel x={826} />
        </g>

        {/* engine */}
        <g className="stroke-fg" strokeWidth="2.4">
          <g className="train-smoke fill-accent-soft" stroke="none">
            <path d="M944 20a7 7 0 0 1 2-13a9 9 0 0 1 17-2a7 7 0 0 1 3 15Z" />
          </g>
          <path d="M930 44l-3-18h20l-3 18Z" className="fill-fg" />
          <rect x="906" y="42" width="66" height="34" rx="12" className="fill-accent" />
          <rect x="866" y="22" width="46" height="54" rx="8" className="fill-coral" />
          <rect x="861" y="16" width="56" height="10" rx="4" className="fill-fg" />
          <rect x="876" y="33" width="26" height="20" rx="5" className="fill-bg" />
          <path d="M972 62l18 14h-18Z" className="fill-sun" />
          <path d="M970 52h.5" strokeWidth="7" className="stroke-sun" />
          <Wheel x={886} r={13} />
          <Wheel x={928} />
          <Wheel x={956} />
        </g>
      </g>

      {/* toys left beside the line, seen on wider screens */}
      <g className="stroke-fg" strokeWidth="2.4">
        <Block x={180} y={60} tone="fill-secondary-soft" letter="1" />
        <Block x={210} y={60} tone="fill-sun" letter="2" />
        <Block x={195} y={32} tone="fill-coral-soft" letter="3" />
        <circle cx="1240" cy="68" r="20" className="fill-coral" />
        <path d="M1222 60c14 2 28 10 34 20M1221 72c8-1 18 4 22 15" className="stroke-bg" strokeWidth="4" />
      </g>
    </svg>
  );
}
