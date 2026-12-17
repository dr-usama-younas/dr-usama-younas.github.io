import { useEffect, useRef } from "react";
import { appConfig } from "@/app.config";
import { BrandMark } from "@/components/art/BrandMark";
import { PhoneIcon, WhatsAppIcon } from "@/components/art/icons";
import { InstallApp } from "@/components/site/InstallApp";
import { MapCard } from "@/components/site/MapCard";
import { loadUrduFont } from "@/lib/urdu-font";
import { ToyTrain } from "@/components/art/ToyTrain";
import { Container } from "./Container";
import { Link } from "./Link";
import { practice } from "@/lib/practice";

/** Contentinfo landmark: verified address, hours, phone, WhatsApp and site navigation. */
export function Footer() {
  const footer = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = footer.current;
    if (!el || !("IntersectionObserver" in window)) return loadUrduFont();
    const watch = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        loadUrduFont();
        watch.disconnect();
      }
    }, { rootMargin: "700px 0px" });
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  return (
    <footer ref={footer} className="text-bg [--color-focus:color-mix(in_oklab,var(--color-bg)_90%,var(--color-accent))]">
      <ToyTrain />
      <div className="bg-fg">
      <Container className="pt-10 pb-16">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <p className="flex items-center gap-3 font-display text-3xl font-semibold tracking-tight text-bg">
              <BrandMark className="size-12 shrink-0" />
              Dr. Usama Younas
            </p>
            <p className="mt-2 text-base text-bg/75">
              MBBS, FCPS child specialist and birth-to-14-year vaccination centre in Bahria Orchard, Lahore. Open every evening from 3:00 pm to 11:00 pm.
            </p>
            <p lang="ur" dir="rtl" className="mt-3 w-fit font-urdu-short text-xl text-bg/90">
              آپ اردو اور انگریزی دونوں میں مشورہ کر سکتے ہیں۔
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={practice.phoneHref}
                className="inline-flex min-h-11 items-center gap-2 rounded-md border border-bg/30 px-4 text-base font-medium tabular-nums text-bg transition-colors hover:border-bg/70 hover:bg-bg/10"
              >
                <PhoneIcon />
                {practice.phone}
              </a>
              <a
                href={`https://wa.me/${practice.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-md bg-accent px-4 text-base font-medium text-accent-fg transition-colors hover:bg-accent/90"
              >
                <WhatsAppIcon />
                WhatsApp the clinic
              </a>
            </div>
            <InstallApp tone="dark" className="mt-4" />
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <p className="text-base font-semibold text-bg">Clinic pages</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 md:grid-cols-1">
              {appConfig.footerNav.map((item) => (
                <li key={item.to + item.label}>
                  <Link to={item.to} className="inline-flex min-h-11 items-center text-base text-bg/80 transition-colors hover:text-bg">
                    {item.to === "/ur" ? <span lang="ur" className="font-urdu-short text-lg">{item.label}</span> : item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <MapCard />
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-bg/15 pt-6 text-sm text-bg/75 sm:flex-row sm:items-baseline sm:justify-between">
          <p className="text-sm text-bg/75">
            &copy; <span suppressHydrationWarning>{new Date().getFullYear()}</span> {practice.clinic}
          </p>
          <p className="max-w-xl text-sm text-bg/75 text-pretty">
            Google rating and reviews come from the clinic&apos;s public Google listing. Fees are published by the clinic and may change; confirm by phone before visiting.
          </p>
        </div>
      </Container>
      </div>
    </footer>
  );
}
