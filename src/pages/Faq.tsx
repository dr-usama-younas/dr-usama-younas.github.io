import { Section } from "@/components/core/Section";
import { Seo } from "@/components/core/Seo";
import { ClosingCta } from "@/components/site/ClosingCta";
import { FaqList } from "@/components/site/FaqList";
import { PageHero } from "@/components/site/PageHero";
import { allFaq } from "@/lib/practice";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";

export function Faq() {
  return (
    <>
      <Seo
        title="Questions parents ask"
        description="Timings, fees, vaccination, languages, appointments and what to bring to Dr. Usama Younas's child specialist clinic in Bahria Orchard, Lahore."
        jsonLd={[faqJsonLd(allFaq), breadcrumbJsonLd([{ name: "Questions", path: "/faq" }])]}
      />
      <PageHero crumb="Questions" title="Questions parents ask" lede="Practical answers about the clinic, fees and vaccination. For anything about your own child, call or message." />
      <Section>
        <h2 className="sr-only">Answers</h2>
        <div className="max-w-4xl">
          <FaqList items={allFaq} />
        </div>
      </Section>
      <ClosingCta title="Still have a question?" />
    </>
  );
}
