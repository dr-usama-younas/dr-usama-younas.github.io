import { DropIcon } from "@/components/art/icons";
import { vaccineSchedule } from "@/lib/practice";

/**
 * A child's vaccination record drawn as a path from birth to nine years, one card per visit, ruled
 * like the paper card parents carry. The line fills and each visit lifts into place as it enters
 * the screen (CSS view timelines, no script); otherwise it is simply all there.
 */
export function VaccineJourney() {
  return (
    <ol className="journey relative mx-auto mt-12 max-w-5xl">
      <li aria-hidden="true" className="journey-track">
        <span className="journey-fill" />
      </li>
      {vaccineSchedule.map((stage, index) => (
        <li key={stage.id} className={`journey-step ${index % 2 ? "journey-step-end" : "journey-step-start"}`}>
          <span aria-hidden="true" className="journey-node">
            <DropIcon className="size-7" />
          </span>
          <div className="journey-card overflow-hidden rounded-lg border-2 border-fg/85 bg-bg">
            <h3 className="border-b-2 border-fg/85 bg-accent-soft px-5 py-2.5 font-display text-2xl font-semibold tracking-tight text-fg">{stage.age}</h3>
            <ul className="px-5">
              {stage.vaccines.map((vaccine) => (
                <li key={vaccine} className="border-b border-line py-2.5 text-base font-medium text-fg last:border-b-0">
                  {vaccine}
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}
