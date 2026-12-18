import { cn } from "@/lib/utils";
import { Stars } from "./Stars";

const tones = {
  sky: { box: "bg-accent-soft", tail: "text-accent-soft" },
  sun: { box: "bg-sun-soft", tail: "text-sun-soft" },
  teal: { box: "bg-secondary-soft", tail: "text-secondary-soft" },
  coral: { box: "bg-coral-soft", tail: "text-coral-soft" },
} as const;

export type QuoteTone = keyof typeof tones;

/** One Google review quoted as written, set as what it is: something a parent said. */
export function ReviewQuote({ name, text, topic, role, tone = "sky" }: { name: string; text: string; topic?: string; role?: string; tone?: QuoteTone }) {
  return (
    <figure data-fx="card" className="flex h-full flex-col">
      <blockquote className={cn("flex-1 rounded-xl p-6 text-pretty sm:p-7", tones[tone].box)}>
        <Stars className="text-lg" />
        <p className="mt-3 text-lg leading-relaxed text-fg">“{text}”</p>
      </blockquote>
      <svg viewBox="0 0 40 22" className={cn("ms-8 -mt-px h-5 w-9 fill-current", tones[tone].tail)} aria-hidden="true">
        <path d="M0 0h40C28 2 16 9 6 22C9 13 7 5 0 0Z" />
      </svg>
      <figcaption className="mt-1 ps-3">
        <span className="block font-display text-lg font-semibold text-fg">{name}</span>
        <span className="block text-sm text-muted">
          {role ? `${role}, ` : ""}Google review{topic ? ` (${topic.toLowerCase()})` : ""}
        </span>
      </figcaption>
    </figure>
  );
}
