import type { ReactNode } from "react";
import { Heading } from "@/components/core/Heading";
import { cn } from "@/lib/utils";

/** Section opening with clear typographic hierarchy: optional plain label, balanced heading, readable lede. */
export function SectionHead({
  title,
  lede,
  level = 2,
  size,
  className,
  children,
}: {
  title: ReactNode;
  lede?: ReactNode;
  level?: 1 | 2;
  size?: "hero" | "5xl" | "4xl" | "3xl" | "2xl";
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <Heading level={level} size={size ?? (level === 1 ? "5xl" : "3xl")} className="tracking-[-0.025em] text-fg">
        {title}
      </Heading>
      {lede ? <p className="mt-4 max-w-[62ch] text-lg text-muted text-pretty">{lede}</p> : null}
      {children}
    </div>
  );
}
