import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * A crisp clinical summary panel: clean white card framed with sky hairline, soft blue header band,
 * and tabular numeric rows for schedules, fees and clinic facts.
 */
export function RecordCard({
  title,
  meta,
  children,
  footer,
  className,
}: {
  title: string;
  meta?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col overflow-hidden rounded-lg border border-line bg-bg shadow-sm", className)}>
      <div className="flex items-baseline justify-between gap-3 border-b border-line bg-surface px-5 py-3.5">
        <span className="font-display text-base font-semibold text-fg">{title}</span>
        {meta ? <span className="text-sm font-medium text-accent">{meta}</span> : null}
      </div>
      <div className="flex-1 px-5 py-4">{children}</div>
      {footer ? <div className="border-t border-line bg-surface/60 px-5 py-3 text-sm text-muted">{footer}</div> : null}
    </div>
  );
}

/** One horizontal record line: clear label on left, tabular value on right. */
export function RecordRow({ label, value, note }: { label: string; value: ReactNode; note?: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-line/70 py-3 last:border-b-0">
      <span className="text-base text-muted">{label}</span>
      <span className="text-end text-base font-semibold tabular-nums text-fg">
        {value}
        {note ? <span className="block text-sm font-normal text-muted">{note}</span> : null}
      </span>
    </div>
  );
}
