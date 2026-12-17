import { PlusIcon } from "@/components/art/icons";
import type { Qa } from "@/lib/practice";
import { cn } from "@/lib/utils";

/** Accessible native disclosure list with 44px+ touch targets and plain answer-first copy. */
export function FaqList({ items, className }: { items: Qa[]; className?: string }) {
  return (
    <div className={cn("border-t border-line", className)}>
      {items.map((item) => (
        <details key={item.q} className="group border-b border-line">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 text-start text-lg font-semibold text-fg transition-colors hover:text-accent [&::-webkit-details-marker]:hidden">
            <span className="text-pretty">{item.q}</span>
            <PlusIcon className="size-6 text-accent transition-transform duration-(--duration-base) ease-out group-open:rotate-45" />
          </summary>
          <p className="max-w-[66ch] pb-6 pe-6 text-base leading-relaxed text-muted text-pretty">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
