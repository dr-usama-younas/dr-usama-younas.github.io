/**
 * App-level facts used by the layout, SEO and the prerender step. Edit the values, keep the shape.
 * Every fact here comes from the clinic's public listing (DoctorLane) or its Google Maps listing.
 */

export interface NavItem {
  label: string;
  /** Internal path ("/about", "/#pricing"), "mailto:" / "tel:" or an absolute URL. */
  to: string;
}

export const appConfig = {
  kind: "pages" as "pages" | "app",
  /** Brand name. Shown in the header, the title template and og:site_name. */
  name: "Dr. Usama Younas",
  /** Short line used in the home page title ("Name | tagline"). */
  tagline: "Child specialist, Bahria Orchard, Lahore",
  /** Fallback meta description for pages that do not pass one. */
  description:
    "Dr. Usama Younas is a child specialist (pediatrician) and vaccination centre in Bahria Orchard, Lahore. Evening clinic, 3 pm to 11 pm daily. Call or WhatsApp +92 308 0945326.",
  lang: "en",
  dir: "ltr" as "ltr" | "rtl",
  locale: "en_PK",
  /** Public origin, no trailing slash. Set VITE_APP_URL at publish. */
  url: (import.meta.env.VITE_APP_URL ?? "").replace(/\/+$/, ""),
  /** Path to a 1200x630 image in public/assets used for og:image. */
  ogImage: "/og.jpg" as string | undefined,
  twitterHandle: undefined as string | undefined,
  nav: [
    { label: "About", to: "/about" },
    { label: "Services", to: "/services" },
    { label: "Vaccination", to: "/vaccination" },
    { label: "Guides", to: "/guides" },
    { label: "Reviews", to: "/reviews" },
    { label: "Visit", to: "/visit" },
  ] as NavItem[],
  footerNav: [
    { label: "Home", to: "/" },
    { label: "About", to: "/about" },
    { label: "Services", to: "/services" },
    { label: "Vaccination", to: "/vaccination" },
    { label: "Reviews", to: "/reviews" },
    { label: "Visit", to: "/visit" },
    { label: "Book a visit", to: "/book" },
    { label: "Parent guides", to: "/guides" },
    { label: "Questions", to: "/faq" },
    { label: "اردو", to: "/ur" },
  ] as NavItem[],
};
