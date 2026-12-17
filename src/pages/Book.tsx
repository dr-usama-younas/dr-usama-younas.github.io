import { Seo } from "@/components/core/Seo";
import { Section } from "@/components/core/Section";
import { BookingForm } from "@/components/site/BookingForm";
import { PageHero } from "@/components/site/PageHero";
import { breadcrumbJsonLd } from "@/lib/seo";

export function Book() {
  return (
    <>
      <Seo
        title="Book a child specialist visit"
        description="Request a child specialist visit with Dr. Usama Younas in Bahria Orchard, Lahore. Write what is happening in your own words and send it on WhatsApp."
        jsonLd={breadcrumbJsonLd([{ name: "Book a visit", path: "/book" }])}
      />
      <PageHero
        crumb="Book a visit"
        title="Tell the clinic what is happening"
        lede="Write it in your own words, in English or Urdu. The form turns it into a WhatsApp message you can send to the clinic's number."
      />
      <Section>
        <BookingForm />
      </Section>
    </>
  );
}
