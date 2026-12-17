import { Section } from "@/components/core/Section";
import { Seo } from "@/components/core/Seo";
import { Button } from "@/components/ui/button";
import { ClosingCta } from "@/components/site/ClosingCta";
import { PageHero } from "@/components/site/PageHero";
import { ReviewQuote } from "@/components/site/ReviewQuote";
import { SectionHead } from "@/components/site/SectionHead";
import { Stars } from "@/components/site/Stars";
import { practice, verifiedReviews } from "@/lib/practice";
import { breadcrumbJsonLd, clinicJsonLd } from "@/lib/seo";

export function Reviews() {
  return (
    <>
      <Seo
        title="Google reviews from parents"
        description="Parents' Google reviews of Dr. Usama Younas, child specialist in Bahria Orchard, Lahore: 5.0 from 63 reviews, with quotes in their own words."
        jsonLd={[clinicJsonLd(), breadcrumbJsonLd([{ name: "Reviews", path: "/reviews" }])]}
      />
      <PageHero
        crumb="Reviews"
        title="Reviews of Dr. Usama Younas"
        lede={`His Google listing showed a 5.0 rating from 63 reviews on ${practice.checkedOn}.`}
        aside={
          <div className="rounded-xl border border-line bg-bg p-6 shadow-md">
            <div className="flex items-end gap-4">
              <span className="font-display text-5xl font-bold leading-none tabular-nums text-fg">5.0</span>
              <div className="pb-1">
                <Stars />
                <p className="mt-1 text-base text-muted">63 Google reviews</p>
              </div>
            </div>
            <Button asChild variant="outline" className="mt-5 w-full">
              <a href={practice.mapsUrl} target="_blank" rel="noopener noreferrer">
                Open the Google listing
              </a>
            </Button>
          </div>
        }
      />

      <Section>
        <SectionHead title="In their own words" lede="Four of the reviews, quoted as written. Longer ones are cut at the end of a sentence." />
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {verifiedReviews.map((review, i) => (
            <ReviewQuote key={review.name} {...review} tone={(["sky", "sun", "teal", "coral"] as const)[i % 4]} />
          ))}
        </div>
      </Section>

      <Section tone="surface">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHead title="The full breakdown" lede="All 63 reviews were five stars when checked. The listing is the source of truth and may have changed since." />
            <ul className="mt-7 grid gap-2.5">
              {practice.google.distribution.map((row) => (
                <li key={row.stars} className="grid grid-cols-[4rem_1fr_2.5rem] items-center gap-3">
                  <span className="text-base text-muted">{row.stars} star</span>
                  <span aria-hidden="true" className="h-2.5 overflow-hidden rounded-full bg-surface-2">
                    <span className="block h-full rounded-full bg-warning" style={{ width: `${(row.count / practice.google.count) * 100}%` }} />
                  </span>
                  <span className="text-end text-base font-semibold tabular-nums text-fg">{row.count}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-fg">What comes up again and again</h2>
            <ul className="mt-5 flex flex-wrap items-baseline gap-x-6 gap-y-2">
              {practice.google.topics.map((topic) => (
                <li key={topic.label} className={`font-display font-semibold text-fg ${topic.count >= 6 ? "text-4xl" : topic.count >= 4 ? "text-3xl" : topic.count >= 3 ? "text-2xl" : "text-xl"}`}>
                  {topic.label} <span className="font-sans text-base font-semibold tabular-nums text-accent">{topic.count}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-muted">Bigger words come up in more reviews.</p>
          </div>
        </div>
      </Section>

      <ClosingCta title="Seen him already?" body="Leave your own review on the Google listing. It helps the next worried parent decide." />
    </>
  );
}
