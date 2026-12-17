import { useState } from "react";
import { PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/art/icons";
import { Section } from "@/components/core/Section";
import { Seo } from "@/components/core/Seo";
import { Button } from "@/components/ui/button";
import { LiveStatus } from "@/components/site/LiveStatus";
import { MapQr } from "@/components/site/MapCard";
import { PageHero } from "@/components/site/PageHero";
import { SectionHead } from "@/components/site/SectionHead";
import { practice, whatsappUrl } from "@/lib/practice";
import { breadcrumbJsonLd, clinicJsonLd } from "@/lib/seo";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

/** The map loads only when asked for, so the page stays fast and sends nothing to Google by itself. */
function MapPanel() {
  const [show, setShow] = useState(false);
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      {show ? (
        <iframe title="Map showing the clinic in Bahria Orchard, Lahore" src={practice.mapsEmbedUrl} className="h-80 w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      ) : (
        <div className="grid min-h-80 place-items-center p-6 text-center">
          <div>
            <PinIcon className="mx-auto size-12 text-accent" />
            <p className="mt-2 font-display text-xl font-semibold text-fg">Block C, Bahria Orchard</p>
            <p className="mt-1 text-base text-muted">Plus code {practice.address.plusCode}</p>
            <Button className="mt-4" onClick={() => setShow(true)}>
              Show the map here
            </Button>
            <div className="mt-5 hidden items-center gap-4 border-t border-line pt-5 text-start sm:flex">
              <a href={practice.mapsUrl} target="_blank" rel="noopener noreferrer" aria-label="Open the clinic in Google Maps" className="block size-24 shrink-0 overflow-hidden rounded-lg border border-line">
                <MapQr />
              </a>
              <p className="max-w-[24ch] text-sm text-muted">Or scan this with your phone camera to open the clinic in Google Maps.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function Visit() {
  return (
    <>
      <Seo
        title="Clinic address, hours and phone"
        description="1054c LCO, Block C, Bahria Orchard, Lahore. Open every day 3 to 11 pm. Phone and WhatsApp +92 308 0945326. Directions, payments and what to bring."
        jsonLd={[clinicJsonLd(), breadcrumbJsonLd([{ name: "Visit", path: "/visit" }])]}
      />
      <PageHero
        crumb="Visit"
        title="Visit the clinic in Bahria Orchard"
        lede="1054c LCO, Block C, Bahria Orchard, Lahore. Open every day from 3:00 pm to 11:00 pm."
        aside={<MapPanel />}
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHead title="Opening hours" lede="Including Sunday. Public holidays can differ, so a quick call helps." />
            <LiveStatus className="mt-4" />
            <table className="mt-6 w-full border-collapse">
              <caption className="sr-only">Clinic hours by day</caption>
              <thead className="sr-only">
                <tr>
                  <th scope="col">Day</th>
                  <th scope="col">Hours</th>
                </tr>
              </thead>
              <tbody>
                {days.map((day) => (
                  <tr key={day} className="border-b border-line">
                    <th scope="row" className="py-3 text-start text-base font-normal text-muted">
                      {day}
                    </th>
                    <td className="py-3 text-end text-base font-semibold tabular-nums text-fg">3:00 pm to 11:00 pm</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-line bg-surface p-6">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-fg">Reach the clinic</h2>
              <a href={practice.phoneHref} className="mt-3 inline-flex min-h-11 items-center font-display text-2xl font-bold tabular-nums text-fg hover:text-accent sm:text-3xl">
                {practice.phone}
              </a>
              <div className="mt-4 grid gap-3">
                <Button asChild size="lg">
                  <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon /> WhatsApp the clinic
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href={practice.phoneHref}>
                    <PhoneIcon /> Call
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href={practice.mapsUrl} target="_blank" rel="noopener noreferrer">
                    <PinIcon /> Directions on Google Maps
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="surface">
        <div className="grid gap-10 md:grid-cols-3">
          {[
            { title: "Payment", items: practice.payments },
            { title: "At the clinic", items: practice.facilities },
            {
              title: "What to bring",
              items: ["The last prescription", "The vaccination card", "Medicine already given, with dose and time", "A temperature reading, if you have one", "A photo of a rash that changed", "Hospital papers, if recently discharged"],
            },
          ].map((group) => (
            <div key={group.title}>
              <h2 className="font-display text-xl font-semibold text-fg">{group.title}</h2>
              <ul className="mt-3 border-t border-line">
                {group.items.map((item) => (
                  <li key={item} className="border-b border-line py-2.5 text-base text-fg">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-8 text-base text-muted">
          Consultation {practice.fee}. Vaccination administration {practice.vaccinationFee}.
        </p>
      </Section>
    </>
  );
}
