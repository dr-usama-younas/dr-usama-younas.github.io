import { VaccineCardArt } from "@/components/art/VaccineCardArt";
import { Link } from "@/components/core/Link";
import { Section } from "@/components/core/Section";
import { Seo } from "@/components/core/Seo";
import { ClosingCta } from "@/components/site/ClosingCta";
import { FaqList } from "@/components/site/FaqList";
import { PageHero } from "@/components/site/PageHero";
import { SectionHead } from "@/components/site/SectionHead";
import { VaccineExplorer } from "@/components/site/VaccineExplorer";
import { extraVaccines, practice, vaccinationFaq, vaccineSchedule, vaccineSources } from "@/lib/practice";
import { breadcrumbJsonLd, clinicJsonLd, faqJsonLd, medicalPageJsonLd } from "@/lib/seo";

const description = "Vaccination centre in Bahria Orchard, Lahore, with Pakistan's childhood vaccine schedule by age. Open daily 3 to 11 pm. WhatsApp +92 308 0945326.";

const th = "py-3 pe-4 text-start text-sm font-semibold text-muted";

export function Vaccination() {
  return (
    <>
      <Seo
        title="Child vaccination centre in Lahore"
        description={description}
        jsonLd={[
          clinicJsonLd(),
          medicalPageJsonLd({ path: "/vaccination", name: "Childhood vaccination schedule and centre", description }),
          faqJsonLd(vaccinationFaq),
          breadcrumbJsonLd([{ name: "Vaccination", path: "/vaccination" }]),
        ]}
      />
      <PageHero
        crumb="Vaccination"
        title="Child vaccination centre in Bahria Orchard"
        lede={`The clinic states that all vaccines from birth to 14 years are available. Listed administration fee ${practice.vaccinationFee}. Call first to check stock.`}
        aside={<VaccineCardArt className="mx-auto max-w-md" />}
      />

      <Section>
        <SectionHead title="What is due at your child's age?" lede="Choose an age. These are the doses in Pakistan's routine schedule." />
        <VaccineExplorer className="mt-8" />
      </Section>

      <Section tone="surface" id="schedule">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHead title="Pakistan's routine vaccine schedule" />
            <div className="mt-6 overflow-x-auto rounded-lg border border-line bg-bg px-5">
              <table className="w-full border-collapse">
                <caption className="sr-only">Routine childhood vaccine schedule in Pakistan by age</caption>
                <thead>
                  <tr className="border-b border-line">
                    <th scope="col" className={th}>
                      Age
                    </th>
                    <th scope="col" className={th}>
                      Vaccines
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {vaccineSchedule.map((row) => (
                    <tr key={row.id} className="border-b border-line align-baseline last:border-b-0">
                      <th scope="row" className="w-32 py-4 pe-4 text-start text-base font-semibold text-fg">
                        {row.age}
                      </th>
                      <td className="py-4 text-base text-fg">{row.vaccines.join(", ")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-muted">
              Sources:{" "}
              {vaccineSources.map((source, i) => (
                <span key={source.url}>
                  {i ? "; " : ""}
                  <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4">
                    {source.label}
                  </a>
                </span>
              ))}
              . Checked {practice.checkedOn}. General information; the doctor confirms what your child needs.
            </p>
          </div>
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-fg">Extra vaccines to ask about</h2>
            <p className="mt-2 text-base text-muted">These are not part of the free routine schedule.</p>
            <ul className="mt-4 border-t border-line">
              {extraVaccines.map((vaccine) => (
                <li key={vaccine.name} className="border-b border-line py-4">
                  <span className="block text-base font-semibold text-fg">{vaccine.name}</span>
                  <span className="block text-base text-muted">{vaccine.when}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-fg">Before the shot</h2>
            <ul className="mt-4 border-t border-line">
              {["Bring the vaccination card, if you have it", "Bring any earlier prescription", "Know your child's weight, if you can", "Say so first if your child is unwell today"].map((item) => (
                <li key={item} className="border-b border-line py-3 text-base text-fg">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-fg">After the shot</h2>
            <p className="mt-4 max-w-[60ch] text-base text-muted text-pretty">
              Mild fever, a sore spot and a fussy child are common for a day or two. Ask for the paracetamol dose for your child's weight before you leave.
            </p>
            <p className="mt-3 max-w-[60ch] text-base text-muted text-pretty">
              Get medical help for a high fever, a swelling that keeps growing, trouble breathing, or a child who is very sleepy or limp. In an emergency go to the nearest hospital or call Rescue 1122.
            </p>
            <p className="mt-4 text-base text-fg">
              Read about <Link to="/guides/measles" className="font-semibold text-accent underline underline-offset-4">measles</Link>,{" "}
              <Link to="/guides/chickenpox" className="font-semibold text-accent underline underline-offset-4">chickenpox</Link> and{" "}
              <Link to="/guides/flu" className="font-semibold text-accent underline underline-offset-4">flu</Link>.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="surface">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead title="Vaccination questions" />
          </div>
          <div className="lg:col-span-8">
            <FaqList items={vaccinationFaq} />
          </div>
        </div>
      </Section>

      <ClosingCta title="Check the card, then come" body="Open every day from 3:00 pm to 11:00 pm, Block C, Bahria Orchard." message="Assalam o alaikum, I want to ask about vaccination for my child. Their age is: " />
    </>
  );
}
