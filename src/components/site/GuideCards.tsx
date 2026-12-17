import { IllnessArt } from "@/components/art/illness";
import { Link } from "@/components/core/Link";
import { parentGuides } from "@/lib/practice";

/** One drawing and one real link per illness guide, so each can be found and ranked. */
export function GuideCards({ exclude, headingLevel = 3, layout = "rows" }: { exclude?: string; headingLevel?: 2 | 3; layout?: "rows" | "stacked" }) {
  const stacked = layout === "stacked";
  const Tag = `h${headingLevel}` as const;
  return (
    <ul className={stacked ? "grid gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-4" : "grid gap-x-8 gap-y-2 sm:grid-cols-2"}>
      {parentGuides
        .filter((guide) => guide.slug !== exclude)
        .map((guide) => (
          <li key={guide.slug}>
            <Link to={`/guides/${guide.slug}`} className={`art-host group flex h-full items-start gap-5 rounded-lg py-5 transition-colors duration-(--duration-fast) hover:bg-surface sm:px-3 ${stacked ? "lg:flex-col lg:gap-4" : ""}`}>
              <IllnessArt slug={guide.slug} className={stacked ? "lg:size-40" : undefined} />
              <span className="block">
                <Tag className="font-display text-xl font-semibold tracking-tight text-fg underline decoration-transparent decoration-2 underline-offset-4 group-hover:decoration-accent">
                  {guide.title}
                </Tag>
                <span className="mt-2 block text-base text-muted text-pretty">{guide.description}</span>
              </span>
            </Link>
          </li>
        ))}
    </ul>
  );
}
