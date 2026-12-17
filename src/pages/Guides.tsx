import { Section } from "@/components/core/Section";
import { Seo } from "@/components/core/Seo";
import { ClosingCta } from "@/components/site/ClosingCta";
import { GuideCards } from "@/components/site/GuideCards";
import { PageHero } from "@/components/site/PageHero";
import { SectionHead } from "@/components/site/SectionHead";
import { urgentSigns } from "@/lib/practice";
import { breadcrumbJsonLd, medicalPageJsonLd } from "@/lib/seo";

const description = "Plain guides for parents on measles, chickenpox, hand foot and mouth disease and flu, plus the signs that need urgent care.";

export function Guides() {
  return (
    <>
      <Seo
        title="Parent guides to childhood illness"
        description={description}
        jsonLd={[medicalPageJsonLd({ path: "/guides", name: "Parent guides to childhood illness", description }), breadcrumbJsonLd([{ name: "Parent guides", path: "/guides" }])]}
      />
      <PageHero
        crumb="Parent guides"
        title="Parent guides to childhood illness"
        lede="What to watch for, what helps at home, what to avoid, and when to stop reading and go to a doctor."
      />
      <Section>
        <h2 className="sr-only">Guides</h2>
        <GuideCards />
      </Section>
      <Section tone="surface">
        <SectionHead title="Urgent signs in any child" lede="Go to the nearest hospital or call Rescue 1122." />
        <ul className="mt-8 grid gap-x-10 rounded-xl bg-coral-soft px-6 py-2 sm:grid-cols-2">
          {urgentSigns.map((sign) => (
            <li key={sign} className="border-b border-fg/10 py-3 text-base font-semibold text-fg">
              {sign}
            </li>
          ))}
        </ul>
      </Section>
      <ClosingCta />
    </>
  );
}
