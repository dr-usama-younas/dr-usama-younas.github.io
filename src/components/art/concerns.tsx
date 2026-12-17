/*
 * One drawing per reason parents come in, in the clinic's two-colour print style: flat soft shapes,
 * navy linework, a sunshine or coral accent. Classes named art-* move once when the drawing is
 * chosen or hovered (see index.css). Decorative: the name of the concern is always beside it.
 */
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

function Art({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 96 96"
      className={cn("art size-16 shrink-0 stroke-fg", className)}
      fill="none"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function Newborn({ className }: { className?: string }) {
  return (
    <Art className={className}>
      <g className="art-rock">
        <path d="M30 40C24 56 28 78 48 90C68 78 72 56 66 40Z" className="fill-accent-soft" />
        <path d="M31 47C42 58 56 62 68 52M34 66C46 74 58 74 66 66" />
        <circle cx="48" cy="29" r="19" className="fill-skin" />
        <path d="M45 10.500C46 6 52 5 54 8C51 8 49 10 49.500 12" />
        <path d="M39 29c2 2.500 5 2.500 7 0M52 29c2 2.500 5 2.500 7 0" />
        <path d="M45 38c2 2 5 2 7 0" />
        <path d="M48 62c-5-3-7-5.500-7-8.500a3.800 3.800 0 0 1 7-2a3.800 3.800 0 0 1 7 2c0 3-2 5.500-7 8.500Z" className="fill-sun" />
      </g>
    </Art>
  );
}

function Fever({ className }: { className?: string }) {
  return (
    <Art className={className}>
      <circle cx="62" cy="30" r="22" className="fill-sun-soft" stroke="none" />
      <path d="M35 17a9 9 0 0 1 18 0v43a17 17 0 1 1-18 0Z" className="fill-bg" />
      <circle cx="44" cy="74" r="9.500" className="fill-coral" stroke="none" />
      <path d="M44 72V30" className="art-mercury stroke-coral" strokeWidth="6" />
      <path d="M53 27h-6M53 37h-6M53 47h-6" />
      <g className="art-heat stroke-coral">
        <path d="M68 46c5 4-4 8 1 13M79 40c5 4-4 9 1 15" />
      </g>
    </Art>
  );
}

function Breathing({ className }: { className?: string }) {
  return (
    <Art className={className}>
      <g className="art-breathe">
        <path d="M41 34C27 28 14 50 13 68C12 81 17 85 25 83C36 80 42 76 42 66Z" className="fill-secondary-soft" />
        <path d="M55 34C69 28 82 50 83 68C84 81 79 85 71 83C60 80 54 76 54 66Z" className="fill-secondary-soft" />
      </g>
      <path d="M48 10v36M48 46c0 7-6 8-12 14M48 46c0 7 6 8 12 14M36 60l-7 3M36 60l1 9M60 60l7 3M60 60l-1 9" />
      <g className="art-puff stroke-secondary">
        <path d="M62 16c6-4 12 3 17-2M64 25c5-2 8 1 12 0" />
      </g>
    </Art>
  );
}

function Tummy({ className }: { className?: string }) {
  return (
    <Art className={className}>
      {/* a glass of ORS with its spoon: fluids come first */}
      <path d="M26 30h36l-4 50a6 6 0 0 1-6 5.500H36a6 6 0 0 1-6-5.500Z" className="fill-bg" />
      <path d="M28.500 50c6-5 12 4 18 0s9-4 13 0l-2.600 30a4 4 0 0 1-4 3.500H35a4 4 0 0 1-4-3.500Z" className="art-liquid fill-sun" stroke="none" />
      <path d="M26 30h36l-4 50a6 6 0 0 1-6 5.500H36a6 6 0 0 1-6-5.500Z" />
      <g className="art-stir">
        <path d="M50 64L72 16" />
        <ellipse cx="74.500" cy="12" rx="5.500" ry="7.500" transform="rotate(25 74.500 12)" className="fill-accent-soft" />
      </g>
      <path d="M78 50c4 5 7 9 7 12.500a7 7 0 0 1-14 0c0-3.500 3-7.500 7-12.500Z" className="fill-accent-soft" />
    </Art>
  );
}

function Growth({ className }: { className?: string }) {
  return (
    <Art className={className}>
      <rect x="14" y="8" width="22" height="80" rx="7" className="fill-sun-soft" />
      <path d="M36 20h-9M36 32h-5M36 44h-9M36 56h-5M36 68h-9M36 80h-5" />
      <g className="art-grow">
        <circle cx="66" cy="38" r="12" className="fill-skin" />
        <path d="M52 88V70c0-10 6-16 14-16s14 6 14 16v18Z" className="fill-accent-soft" />
        <path d="M62 37.500h.5M70 37.500h.5M63 43c2 1.800 4 1.800 6 0" />
        <path d="M60 27c2-6 9-7 13-3" />
      </g>
      <path d="M44 26h10" className="stroke-coral" strokeWidth="3.400" />
    </Art>
  );
}

function Vaccine({ className }: { className?: string }) {
  return (
    <Art className={className}>
      <g transform="rotate(45 48 48)">
        <g className="art-plunge">
          <path d="M48 4v18M40 4h16" />
        </g>
        <path d="M34 22h28" />
        <rect x="38" y="22" width="20" height="42" rx="4" className="fill-bg" />
        <rect x="41" y="44" width="14" height="17" rx="2" className="fill-secondary" stroke="none" />
        <path d="M58 32h-7M58 40h-7" />
        <path d="M43 64h10l-2 7h-6ZM48 71v17" />
      </g>
      <path d="M78 58c4 5 7 9 7 12.500a7 7 0 0 1-14 0c0-3.500 3-7.500 7-12.500Z" className="art-drip fill-sun" />
    </Art>
  );
}

const drawings = {
  newborn: Newborn,
  illnesses: Fever,
  respiratory: Breathing,
  digestive: Tummy,
  growth: Growth,
  vaccination: Vaccine,
} as const;

export function ConcernArt({ id, className }: { id: string; className?: string }) {
  const Drawing = drawings[id as keyof typeof drawings];
  return Drawing ? <Drawing className={className} /> : null;
}
