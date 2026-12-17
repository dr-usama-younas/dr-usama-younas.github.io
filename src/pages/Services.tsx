import { ConcernArt } from "@/components/art/concerns";
import { Link } from "@/components/core/Link";
import { Section } from "@/components/core/Section";
import { Seo } from "@/components/core/Seo";
import { Button } from "@/components/ui/button";
import { ClosingCta } from "@/components/site/ClosingCta";
import { PageHero } from "@/components/site/PageHero";
import { RecordCard, RecordRow } from "@/components/site/RecordCard";
import { SectionHead } from "@/components/site/SectionHead";
import { clinicalServices, practice, urgentSigns } from "@/lib/practice";
import { breadcrumbJsonLd, clinicJsonLd } from "@/lib/seo";

export function Services() {
  return (
    <>
      <Seo
        title="Pediatric services and fees in Lahore"
        description="Newborn care, fever and infections, cough, stomach illness, growth, nutrition and vaccination in Bahria Orchard, Lahore. Consultation Rs 1,500."
        jsonLd={[clinicJsonLd(), breadcrumbJsonLd([{ name: "Services", path: "/services" }])]}
      />
      <PageHero
        crumb="Services"
        title="Child specialist services in Bahria Orchard"
        lede="Care for newborns, children and teenagers, with a vaccination centre in the same clinic."
        aside={
          <RecordCard title="Fees">
            <RecordRow label="Consultation" value={practice.fee} />
            <RecordRow label="Vaccination administration" value={practice.vaccinationFee} />
            <RecordRow label="Pay by" value="Cash, card, JazzCash, Easypaisa, Raast" />
          </RecordCard>
        }
      />

      <Section>
        <nav aria-label="Services on this page">
          <ul className="flex flex-wrap gap-2">
            {clinicalServices.map((s) => (
              <li key={s.id}>
                <Link to={`#${s.id}`} className="inline-flex min-h-11 items-center rounded-md border border-line px-4 text-base font-medium text-fg hover:border-accent/45 hover:bg-surface">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-10">
          {clinicalServices.map((service) => (
            <section key={service.id} id={service.id} aria-labelledby={`${service.id}-h`} className="grid gap-6 border-t border-line py-10 lg:grid-cols-12 lg:gap-12">
              <div className="art-host lg:col-span-5">
                <ConcernArt id={service.id} className="mb-4 size-24" />
                <h2 id={`${service.id}-h`} className="font-display text-3xl font-semibold tracking-tight text-fg">
                  {service.name}
                </h2>
                <p className="mt-3 text-lg text-muted text-pretty">{service.intro}</p>
              </div>
              <div className="lg:col-span-7">
                <ul className="grid gap-x-8 border-t border-line sm:grid-cols-2">
                  {service.items.map((item) => (
                    <li key={item} className="border-b border-line py-3 text-base text-fg">
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-base text-muted">
                  <strong className="text-fg">Bring: </strong>
                  {service.bring}
                </p>
                {service.id === "vaccination" ? (
                  <Button asChild className="mt-4">
                    <Link to="/vaccination">See the vaccine schedule</Link>
                  </Button>
                ) : null}
              </div>
            </section>
          ))}
        </div>
      </Section>

      <Section tone="surface">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHead title="Do not wait for an appointment if" lede="If you see any of these, go to the nearest hospital or call Rescue 1122. This list is general guidance and not a diagnosis." />
          </div>
          <ul className="grid gap-x-8 rounded-xl bg-coral-soft px-5 py-2 sm:grid-cols-2 lg:col-span-7">
            {urgentSigns.map((sign) => (
              <li key={sign} className="border-b border-fg/10 py-3 text-base font-semibold text-fg">
                {sign}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <ClosingCta message="Assalam o alaikum, my child is unwell. Can I bring them today?" />
    </>
  );
}
