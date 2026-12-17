import { appConfig } from "@/app.config";
import { fullAddress, practice, type Qa } from "./practice";
import { publicUrl } from "./site-url";

/*
 * One connected entity graph: the clinic, the doctor who practises there, the website, and each
 * page. No rating or review markup on purpose: Google treats a business marking up reviews about
 * itself as ineligible and against its guidelines. The reviews are visible text instead.
 */

/** Absolute URL once the public domain is set, otherwise a root-relative one. */
export function siteUrl(path = "/"): string {
  return publicUrl(path);
}

const clinicId = () => siteUrl("/#clinic");
const doctorId = () => siteUrl("/#doctor");
const websiteId = () => siteUrl("/#website");

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: `${practice.address.street}, ${practice.address.area}`,
  addressLocality: practice.address.city,
  addressRegion: practice.address.region,
  addressCountry: "PK",
};

export function clinicJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "@id": clinicId(),
    name: practice.clinic,
    alternateName: ["Dr. Usama Younas Child Specialist", "Dr Usama Younas Vaccination Center"],
    description: `Child specialist and vaccination centre in Bahria Orchard, Lahore, open every day from 3 pm to 11 pm.`,
    url: siteUrl("/"),
    ...(appConfig.url ? { image: [siteUrl("/assets/doctor-hero-1200.webp")], logo: siteUrl("/icon-512.png") } : {}),
    telephone: practice.phoneE164,
    address: postalAddress,
    geo: { "@type": "GeoCoordinates", latitude: practice.geo.lat, longitude: practice.geo.lng },
    hasMap: practice.mapsUrl,
    areaServed: [
      { "@type": "Place", name: "Bahria Orchard, Lahore" },
      { "@type": "City", name: "Lahore" },
    ],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "15:00",
      closes: "23:00",
    },
    medicalSpecialty: "https://schema.org/Pediatric",
    priceRange: `Consultation ${practice.fee}`,
    currenciesAccepted: "PKR",
    paymentAccepted: practice.payments.join(", "),
    availableService: ["Childhood vaccination", "Newborn and infant care", "Growth and nutrition monitoring"].map((name) => ({
      "@type": "MedicalTherapy",
      name,
    })),
    sameAs: [practice.doctorLaneUrl, practice.mapsUrl],
  };
}

export function doctorJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "IndividualPhysician",
    "@id": doctorId(),
    name: practice.doctor,
    url: siteUrl("/about"),
    ...(appConfig.url ? { image: siteUrl("/assets/doctor-desk-1200.webp") } : {}),
    telephone: practice.phoneE164,
    address: postalAddress,
    medicalSpecialty: "https://schema.org/Pediatric",
    practicesAt: { "@type": "MedicalClinic", "@id": clinicId(), name: practice.clinic, address: fullAddress },
    knowsLanguage: ["ur", "en"],
    hasCredential: ["MBBS", "FCPS"].map((name) => ({ "@type": "EducationalOccupationalCredential", name })),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId(),
    name: appConfig.name,
    url: siteUrl("/"),
    inLanguage: ["en-PK", "ur-PK"],
    publisher: { "@id": clinicId() },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: siteUrl(item.path),
    })),
  };
}

/** A health information page. No `reviewedBy` until Dr. Usama has actually reviewed it. */
export function medicalPageJsonLd({ path, name, description, condition }: { path: string; name: string; description: string; condition?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": siteUrl(path),
    url: siteUrl(path),
    name,
    description,
    inLanguage: "en-PK",
    isPartOf: { "@id": websiteId() },
    publisher: { "@id": clinicId() },
    audience: { "@type": "PeopleAudience", audienceType: "Parents" },
    ...(condition ? { about: { "@type": "MedicalCondition", name: condition } } : {}),
  };
}

/** FAQPage data mirroring the visible questions and answers exactly. */
export function faqJsonLd(items: Qa[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}
