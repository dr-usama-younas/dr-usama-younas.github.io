import { Link } from "@/components/core/Link";
import { Section } from "@/components/core/Section";
import { Seo } from "@/components/core/Seo";
import { Button } from "@/components/ui/button";
import { ClosingCta } from "@/components/site/ClosingCta";
import { DoctorPlate } from "@/components/site/DoctorPlate";
import { PageHero } from "@/components/site/PageHero";
import { RecordCard, RecordRow } from "@/components/site/RecordCard";
import { SectionHead } from "@/components/site/SectionHead";
import { practice } from "@/lib/practice";
import { breadcrumbJsonLd, clinicJsonLd, doctorJsonLd } from "@/lib/seo";

const described = [
  { word: "Patient listener", count: 4, meaning: "He hears the whole story before he examines the child." },
  { word: "Careful examination", count: 3, meaning: "The child is checked properly, not for a minute at the door." },
  { word: "Clear explanations", count: 3, meaning: "He says what it is and what to do, in plain words, in Urdu or English." },
  { word: "Polite", count: 3, meaning: "Parents are treated as the people who know the child best." },
  { word: "Diagnosis", count: 3, meaning: "Finding the actual cause is something patients mention." },
];

export function About() {
  return (
    <>
      <Seo
        title="About the doctor, MBBS, FCPS"
        description="Dr. Usama Younas is a child specialist (pediatrician) with MBBS and FCPS, running an evening clinic and vaccination centre in Bahria Orchard, Lahore."
        jsonLd={[doctorJsonLd(), clinicJsonLd(), breadcrumbJsonLd([{ name: "About", path: "/about" }])]}
      />
      <PageHero
        crumb="About"
        title="Dr. Usama Younas, child specialist"
        lede="MBBS, FCPS. He runs a child specialist clinic and vaccination centre in Bahria Orchard, Lahore, open every evening, in Urdu or English."
        aside={<DoctorPlate />}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHead title="A children's doctor works from the whole story" />
            <div className="mt-6 grid max-w-[64ch] gap-5 text-lg text-muted">
              <p>
                A young child cannot describe what is wrong the way an adult can. A pediatrician works from the parent's
                account, from how the child behaves when handled, and from what has changed. That is why a good visit
                starts with a conversation and why the examination matters so much afterwards.
              </p>
              <p>
                The vaccination centre is in the same clinic, so one visit can cover both the illness in front of you and
                the dose that is due.
              </p>
              <p>
                No detail is too small: how much your child drank, how many wet nappies, what the rash looked like an
                hour ago. Bring them, even the messy ones.
              </p>
            </div>
          </div>
          <aside className="lg:col-span-5">
            <RecordCard title="The practice" footer={`From the clinic's public listings, checked ${practice.checkedOn}.`}>
              <RecordRow label="Specialty" value="Child specialist" note="Pediatrician" />
              <RecordRow label="Qualifications" value="MBBS, FCPS" />
              <RecordRow label="Clinic" value="Bahria Orchard" note="Block C, Lahore" />
              <RecordRow label="Hours" value="3 pm to 11 pm" note="Every day" />
              <RecordRow label="Languages" value="Urdu, English" />
              <RecordRow label="Consultation" value={practice.fee} />
              <RecordRow label="Google rating" value="5.0 of 5" note="63 reviews" />
            </RecordCard>
          </aside>
        </div>
      </Section>

      <Section tone="surface">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHead
              title="The words parents use"
              lede="Google groups the words that repeat across reviews. These come from his listing, with how many reviews mention each."
            />
            <Button asChild variant="outline" className="mt-6">
              <Link to="/reviews">Read the reviews</Link>
            </Button>
          </div>
          <ul className="border-t border-line lg:col-span-7">
            {described.map((item) => (
              <li key={item.word} className="grid gap-1 border-b border-line py-5 sm:grid-cols-[13rem_1fr] sm:gap-6">
                <span>
                  <span className="block text-lg font-semibold text-fg">{item.word}</span>
                  <span className="block text-sm text-muted">{item.count} reviews</span>
                </span>
                <span className="text-base text-muted">{item.meaning}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <ClosingCta title="Come and ask your questions" />
    </>
  );
}
