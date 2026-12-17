/*
 * One drawing per parent guide, showing the sign a parent would look for. Decorative: the guide's
 * title and text say what the illness is.
 */
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

function Frame({ className, tone, children }: { className?: string; tone: string; children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={cn("art size-28 shrink-0 stroke-fg", className)}
      fill="none"
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="4" y="4" width="112" height="116" rx="30" className={tone} stroke="none" />
      {children}
    </svg>
  );
}

/** A child's face: ears, head, side-swept hair. */
function Face({ children }: { children: ReactNode }) {
  return (
    <g className="art-nod">
      <circle cx="25" cy="68" r="7" className="fill-skin" />
      <circle cx="95" cy="68" r="7" className="fill-skin" />
      <path d="M26 62c0-22 15-36 34-36s34 14 34 36c0 24-15 42-34 42S26 86 26 62Z" className="fill-skin" />
      <path d="M26 58C24 34 41 20 62 21c20 1 34 16 32 37-6-9-11-12-15-18-8 9-27 13-45 7-2 5-5 8-8 11Z" className="fill-fg" />
      {children}
    </g>
  );
}

const measlesSpots: [number, number, number][] = [
  [37, 63, 2.6], [43, 72, 2], [35, 77, 2.3], [49, 78, 1.7], [42, 84, 2], [80, 62, 2.4], [74, 74, 2.1], [85, 76, 2.5], [71, 83, 1.8], [62, 70, 1.6], [56, 55, 1.8], [68, 53, 2.1], [88, 68, 1.6],
];

function Measles({ className }: { className?: string }) {
  return (
    <Frame className={className} tone="fill-coral-soft">
      <Face>
        <path d="M43 62c3 2 7 2 10 0M67 62c3 2 7 2 10 0" />
        <path d="M51 92c5-4 13-4 18 0" />
        <g className="art-spots fill-coral" stroke="none">
          {measlesSpots.map(([x, y, r]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />
          ))}
        </g>
      </Face>
    </Frame>
  );
}

const blisters: [number, number, number][] = [
  [39, 68, 5], [46, 83, 3.6], [80, 70, 4.4], [73, 87, 4], [63, 52, 3.4], [86, 56, 3],
];

function Chickenpox({ className }: { className?: string }) {
  return (
    <Frame className={className} tone="fill-sun-soft">
      <Face>
        <path d="M45 62h.5M73 62h.5" strokeWidth="5" />
        <path d="M51 90c5-2 12-2 18 1" />
        <g className="art-spots">
          {blisters.map(([x, y, r]) => (
            <g key={`${x}-${y}`}>
              <circle cx={x} cy={y} r={r} className="fill-coral" stroke="none" />
              <circle cx={x - r / 3} cy={y - r / 3} r={r / 3} className="fill-bg" stroke="none" />
            </g>
          ))}
        </g>
      </Face>
    </Frame>
  );
}

function HandFootMouth({ className }: { className?: string }) {
  return (
    <Frame className={className} tone="fill-secondary-soft">
      <g className="art-wave">
        <path
          d="M43 112C39 100 33 92 22 80c-5-6 3-13 9-8l13 13-4-42c-1-9 11-10 12-1l5 29 1-40c0-9 12-9 12 0l1 40 7-34c2-9 13-6 11 3l-6 37 12-18c5-7 14-1 10 6L82 93c-3 8-5 13-6 19Z"
          className="fill-skin"
        />
        <g className="art-spots fill-coral" stroke="none">
          <circle cx="52" cy="88" r="3.400" />
          <circle cx="66" cy="81" r="2.800" />
          <circle cx="63" cy="96" r="3" />
          <circle cx="74" cy="92" r="2.300" />
          <circle cx="49" cy="52" r="2.200" />
          <circle cx="63" cy="39" r="2.200" />
          <circle cx="79" cy="48" r="2.200" />
          <circle cx="33" cy="80" r="2.200" />
        </g>
      </g>
    </Frame>
  );
}

function Flu({ className }: { className?: string }) {
  return (
    <Frame className={className} tone="fill-accent-soft">
      <Face>
        <path d="M43 61c3 2 7 2 10 0M67 61c3 2 7 2 10 0" />
        <ellipse cx="40" cy="76" rx="7" ry="4.500" className="fill-coral" stroke="none" opacity="0.55" />
        <ellipse cx="80" cy="76" rx="7" ry="4.500" className="fill-coral" stroke="none" opacity="0.55" />
        <path d="M55 86h10" />
        <path d="M65 86l25 9" strokeWidth="7" />
        <path d="M65 86l25 9" className="stroke-bg" strokeWidth="3" />
      </Face>
      <path d="M32 100c18 10 40 10 56 0l5 12c-20 10-46 10-66 0Z" className="fill-sun" />
      <path d="M42 108l-4 10M50 110l-3 9" />
    </Frame>
  );
}

const drawings = {
  measles: Measles,
  chickenpox: Chickenpox,
  "hand-foot-mouth-disease": HandFootMouth,
  flu: Flu,
} as const;

export function IllnessArt({ slug, className }: { slug: string; className?: string }) {
  const Drawing = drawings[slug as keyof typeof drawings];
  return Drawing ? <Drawing className={className} /> : null;
}
