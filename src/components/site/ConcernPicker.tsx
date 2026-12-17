import { useState, type KeyboardEvent } from "react";
import { ConcernArt } from "@/components/art/concerns";
import { WhatsAppIcon } from "@/components/art/icons";
import { Link } from "@/components/core/Link";
import { Button } from "@/components/ui/button";
import { clinicalServices, whatsappUrl } from "@/lib/practice";
import { cn } from "@/lib/utils";

const short: Record<string, string> = {
  newborn: "Newborn",
  illnesses: "Fever",
  respiratory: "Cough",
  digestive: "Tummy",
  growth: "Growth",
  vaccination: "Vaccines",
};

/**
 * "What brings you in?" Choose a worry and see what is looked at and what to bring. Every panel is
 * in the prerendered HTML (inactive ones are `hidden`), so search engines and agents read all six.
 */
export function ConcernPicker() {
  const [activeId, setActiveId] = useState("illnesses");

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const index = clinicalServices.findIndex((s) => s.id === activeId);
    const last = clinicalServices.length - 1;
    const step = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 0;
    const next = event.key === "Home" ? 0 : event.key === "End" ? last : step ? (index + step + last + 1) % (last + 1) : -1;
    const service = clinicalServices[next];
    if (!service) return;
    event.preventDefault();
    setActiveId(service.id);
    document.getElementById(`concern-tab-${service.id}`)?.focus();
  }

  return (
    <div className="mt-10 grid gap-5 lg:grid-cols-12 lg:gap-8">
      <div role="tablist" aria-label="Choose what you are worried about" onKeyDown={onKeyDown} className="grid grid-cols-3 gap-2 lg:col-span-4 lg:grid-cols-1">
        {clinicalServices.map((service) => {
          const selected = service.id === activeId;
          return (
            <button
              key={service.id}
              type="button"
              role="tab"
              id={`concern-tab-${service.id}`}
              aria-selected={selected}
              aria-controls={`concern-panel-${service.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveId(service.id)}
              className={cn(
                "art-host flex cursor-pointer select-none flex-col items-center gap-1 rounded-lg border-2 px-2 py-3 text-center transition-[background-color,border-color,transform] duration-(--duration-fast) ease-out active:scale-[0.98] lg:flex-row lg:gap-4 lg:px-4 lg:py-2.5 lg:text-start",
                selected ? "border-accent bg-accent-soft" : "border-line bg-bg hover:border-accent/45",
              )}
            >
              <ConcernArt id={service.id} className="size-14" />
              <span className="font-display text-base font-semibold leading-tight text-fg lg:text-lg">
                <span className="lg:hidden">{short[service.id]}</span>
                <span className="hidden lg:inline">{service.name}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="lg:col-span-8">
        {clinicalServices.map((service) => (
          <div
            key={service.id}
            role="tabpanel"
            id={`concern-panel-${service.id}`}
            aria-labelledby={`concern-tab-${service.id}`}
            hidden={service.id !== activeId}
            className="h-full rounded-xl bg-accent-soft p-5 sm:p-8"
          >
            <div className="flex flex-col-reverse gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="max-w-xl">
                <h3 className="font-display text-3xl font-semibold tracking-tight text-fg">{service.name}</h3>
                <p className="mt-3 text-lg text-fg text-pretty">{service.intro}</p>
              </div>
              <span className="art-play shrink-0 self-center sm:self-start">
                <ConcernArt id={service.id} className="size-32 sm:size-40" />
              </span>
            </div>
            <ul className="mt-6 grid gap-x-8 border-t border-fg/15 sm:grid-cols-2">
              {service.items.map((item) => (
                <li key={item} className="border-b border-fg/15 py-3 text-base font-medium text-fg">
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 max-w-[62ch] text-base text-fg">
              <strong>Bring with you: </strong>
              {service.bring}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
              <Button asChild size="lg">
                <a href={whatsappUrl(`Assalam o alaikum. I would like to ask about ${service.name.toLowerCase()} for my child. Their age is: `)} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon /> Ask about this
                </a>
              </Button>
              <Link
                to={service.id === "vaccination" ? "/vaccination" : `/services#${service.id}`}
                className="inline-flex min-h-11 items-center text-base font-semibold text-accent underline underline-offset-4 hover:text-fg"
              >
                {service.id === "vaccination" ? "See the vaccine schedule" : `More on ${service.name.toLowerCase()}`}
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
