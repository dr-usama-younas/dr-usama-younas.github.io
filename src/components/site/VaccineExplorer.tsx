import { useState, type KeyboardEvent } from "react";
import { DropIcon, WhatsAppIcon } from "@/components/art/icons";
import { Button } from "@/components/ui/button";
import { vaccineSchedule, whatsappUrl } from "@/lib/practice";
import { cn } from "@/lib/utils";

/**
 * Age-by-age vaccine check. Every panel is in the prerendered HTML (inactive ones are `hidden`),
 * so search engines and agents read the whole schedule, not only the selected tab.
 */
export function VaccineExplorer({ className }: { className?: string }) {
  const [activeId, setActiveId] = useState<string>("6-weeks");

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const index = vaccineSchedule.findIndex((s) => s.id === activeId);
    const last = vaccineSchedule.length - 1;
    const next =
      event.key === "ArrowRight" ? (index === last ? 0 : index + 1)
      : event.key === "ArrowLeft" ? (index === 0 ? last : index - 1)
      : event.key === "Home" ? 0
      : event.key === "End" ? last
      : -1;
    const stage = vaccineSchedule[next];
    if (!stage) return;
    event.preventDefault();
    setActiveId(stage.id);
    document.getElementById(`vaccine-tab-${stage.id}`)?.focus();
  }

  return (
    <div className={cn("grid gap-5", className)}>
      <div role="tablist" aria-label="Choose your child's age" className="flex flex-wrap gap-2" onKeyDown={onKeyDown}>
        {vaccineSchedule.map((stage) => {
          const selected = stage.id === activeId;
          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              id={`vaccine-tab-${stage.id}`}
              aria-selected={selected}
              aria-controls={`vaccine-panel-${stage.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveId(stage.id)}
              className={cn(
                "min-h-11 cursor-pointer select-none rounded-md border px-4 text-base font-medium transition-[transform,background-color,border-color,color] duration-(--duration-fast) ease-out active:scale-[0.97]",
                selected ? "border-accent bg-accent text-accent-fg" : "border-line bg-bg text-fg hover:border-accent/45 hover:bg-surface",
              )}
            >
              {stage.shortLabel}
            </button>
          );
        })}
      </div>

      {vaccineSchedule.map((stage) => (
        <div
          key={stage.id}
          role="tabpanel"
          id={`vaccine-panel-${stage.id}`}
          aria-labelledby={`vaccine-tab-${stage.id}`}
          hidden={stage.id !== activeId}
          className="rounded-xl border border-line bg-bg p-6 shadow-md sm:p-8"
        >
          <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <h3 className="flex items-center gap-3 font-display text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
                <DropIcon className="size-8" />
                {stage.heading}
              </h3>
              <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-muted text-pretty">{stage.summary}</p>
              <ul className="mt-5 grid gap-x-8 border-t border-line sm:grid-cols-2">
                {stage.vaccines.map((vaccine) => (
                  <li key={vaccine} className="border-b border-line py-3 text-lg font-semibold text-fg">
                    {vaccine}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg bg-sun-soft p-5 lg:col-span-5">
              <p className="text-base font-semibold text-fg">For this visit</p>
              <p className="mt-2 text-base leading-relaxed text-fg text-pretty">{stage.parentTip}</p>
              <Button asChild className="mt-5 w-full">
                <a
                  href={whatsappUrl(`Assalam o alaikum. I would like to ask about the vaccines due for my child (${stage.age}).`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon /> Ask about these vaccines
                </a>
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
