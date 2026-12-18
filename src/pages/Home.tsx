import { HoursClock } from "@/components/art/HoursClock";
import { PhoneIcon, PinIcon } from "@/components/art/icons";
import { Link } from "@/components/core/Link";
import { Section } from "@/components/core/Section";
import { Seo } from "@/components/core/Seo";
import { Button } from "@/components/ui/button";
import { ClosingCta } from "@/components/site/ClosingCta";
import { ConcernPicker } from "@/components/site/ConcernPicker";
import { FaqList } from "@/components/site/FaqList";
import { GuideCards } from "@/components/site/GuideCards";
import { Hero } from "@/components/site/Hero";
import { ReviewQuote } from "@/components/site/ReviewQuote";
import { SectionHead } from "@/components/site/SectionHead";
import { VaccineJourney } from "@/components/site/VaccineJourney";
import { homeFaq, practice, verifiedReviews, whatsappUrl } from "@/lib/practice";
import { clinicJsonLd, doctorJsonLd, faqJsonLd, websiteJsonLd } from "@/lib/seo";

const textLink = "inline-flex min-h-11 items-center gap-2 text-base font-semibold text-accent underline underline-offset-4 hover:text-fg";

function Care() {
  return (
    <Section id="care">
      <SectionHead title="What is worrying you today?" lede="Choose one to see what the doctor looks at and what to bring." />
      <ConcernPicker />
      <Link to="/services" className={`${textLink} mt-6`}>
        All services and fees
      </Link>
    </Section>
  );
}

function Journey() {
  return (
    <Section tone="surface" id="vaccine-journey">
      <SectionHead
        title="Your child's vaccine card, visit by visit"
        lede="Pakistan's routine schedule, from the day of birth to the HPV dose for nine-year-old girls. Bring the card and the doctor checks what is due."
      />
      <VaccineJourney />
      <div className="mt-10 flex flex-wrap items-center gap-4">
        <Button asChild size="lg">
          <Link to="/vaccination">Check what is due for my child</Link>
        </Button>
        <a href={whatsappUrl("Assalam o alaikum, I want to ask about vaccination for my child.")} target="_blank" rel="noopener noreferrer" className={textLink}>
          Ask on WhatsApp
        </a>
      </div>
    </Section>
  );
}

const visit = [
  { title: "Message or call", body: "Say your child's age and what is happening, so the clinic knows what to expect." },
  { title: "Bring the card", body: "The vaccination card, the last prescription and any medicine already given." },
  { title: "Tell him the whole story", body: "Parents describe him as a patient listener who examines the child properly." },
  { title: "Leave with a plan", body: "What it is and what to do next, explained in Urdu or English." },
];

function VisitSteps() {
  return (
    <Section id="how-a-visit-goes">
      <SectionHead title="How a visit goes" />
      <ol className="mt-8 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
        {visit.map((step, index) => (
          <li key={step.title} data-fx="card" className="border-t-2 border-fg/85 py-5">
            <span aria-hidden="true" className="font-display text-4xl font-bold tabular-nums text-accent">
              {index + 1}
            </span>
            <span className="mt-2 block text-lg font-semibold text-fg">{step.title}</span>
            <span className="mt-1 block text-base text-muted text-pretty">{step.body}</span>
          </li>
        ))}
      </ol>
      <Link to="/about" className={`${textLink} mt-2`}>
        More about Dr. Usama
      </Link>
    </Section>
  );
}

function Reviews() {
  return (
    <Section tone="surface" id="reviews">
      <SectionHead title="What parents say on Google" lede={`Quoted from his public listing, checked ${practice.checkedOn}.`} />
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {verifiedReviews.filter((r) => r.name !== "Aisha Younas").map((review, i) => (
          <ReviewQuote key={review.name} {...review} tone={(["sky", "sun", "teal"] as const)[i % 3]} />
        ))}
      </div>
      <div className="mt-7 flex flex-wrap items-center gap-5">
        <Button asChild variant="outline">
          <Link to="/reviews">Read more reviews</Link>
        </Button>
        <a href={practice.mapsUrl} target="_blank" rel="noopener noreferrer" className={textLink}>
          See all on Google
        </a>
      </div>
    </Section>
  );
}

function Guides() {
  return (
    <Section id="guides">
      <SectionHead title="When your child has a rash or a fever" lede="Short guides to the illnesses parents ask about most: what to watch for, what to avoid, when to hurry." />
      <div className="mt-8">
        <GuideCards layout="stacked" />
      </div>
      <Link to="/guides" className={`${textLink} mt-4`}>
        All parent guides
      </Link>
    </Section>
  );
}

function VisitClinic() {
  return (
    <Section tone="inverse" id="visit">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <h2 className="font-display text-5xl font-bold leading-[0.98] tracking-[-0.03em]">Open till 11&nbsp;pm, every day</h2>
          <p className="mt-5 max-w-md text-lg text-bg/85 text-pretty">
            Come after work, after school, or after the fever starts at dinner. Sundays included.
          </p>
          <address className="mt-6 flex items-start gap-2.5 text-lg not-italic leading-relaxed">
            <PinIcon className="mt-1 size-7" />
            <span>
              1054c LCO, Block C
              <br />
              Bahria Orchard, Lahore
            </span>
          </address>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href={practice.mapsUrl} target="_blank" rel="noopener noreferrer">
                <PinIcon /> Get directions
              </a>
            </Button>
            <a href={practice.phoneHref} className="inline-flex min-h-12 items-center gap-2 rounded-md border border-bg/30 px-5 text-base font-semibold tabular-nums hover:bg-bg/10">
              <PhoneIcon /> {practice.phone}
            </a>
          </div>
        </div>
        <div className="flex justify-center lg:col-span-5">
          <HoursClock />
        </div>
      </div>
    </Section>
  );
}

export function Home() {
  return (
    <>
      <Seo
        description="Child specialist and vaccination centre in Bahria Orchard, Lahore. Dr. Usama Younas sees children daily, 3 to 11 pm. Call or WhatsApp +92 308 0945326."
        jsonLd={[clinicJsonLd(), doctorJsonLd(), websiteJsonLd(), faqJsonLd(homeFaq)]}
      />
      <Hero />
      <Care />
      <Journey />
      <VisitSteps />
      <Reviews />
      <Guides />
      <VisitClinic />
      <Section>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead title="Before you come" lede="Short answers to the questions parents ask first." />
            <Link to="/faq" className={`${textLink} mt-4`}>
              All questions
            </Link>
          </div>
          <div className="lg:col-span-8">
            <FaqList items={homeFaq} />
          </div>
        </div>
      </Section>
      <ClosingCta />
    </>
  );
}
