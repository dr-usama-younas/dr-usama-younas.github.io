/**
 * The clinic's mark: a big heart holding a small one. Drawn from the two ideas in the clinic's own
 * logo (care for a child, the yellow heart) so it stays readable at favicon size.
 * public/favicon.svg carries the same paths.
 */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
      <rect width="48" height="48" rx="14" className="fill-accent" />
      <path
        d="M24 39C14.500000 33 8 26.5 8 19.200000C8 14.100000 11.800000 10.500000 16.400000 10.500000C19.800000 10.500000 22.600000 12.400000 24 15.200000C25.400000 12.400000 28.200000 10.500000 31.600000 10.500000C36.200000 10.500000 40 14.100000 40 19.200000"
        className="stroke-accent-fg"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M30.500000 37.200000C26 34.200000 23.200000 31.400000 23.200000 28C23.200000 25.600000 25 23.900000 27.200000 23.900000C28.700000 23.900000 29.900000 24.700000 30.500000 26C31.100000 24.700000 32.300000 23.900000 33.800000 23.900000C36 23.900000 37.800000 25.600000 37.800000 28C37.800000 31.400000 35 34.200000 30.500000 37.200000Z"
        className="fill-sun"
      />
    </svg>
  );
}
