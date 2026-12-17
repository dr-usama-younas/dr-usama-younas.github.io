import { PhoneIcon, WhatsAppIcon } from "@/components/art/icons";
import { ToyTrain } from "@/components/art/ToyTrain";
import { Container } from "@/components/core/Container";
import { Heading } from "@/components/core/Heading";
import { Link } from "@/components/core/Link";
import { Button } from "@/components/ui/button";
import { practice, whatsappUrl } from "@/lib/practice";

/** Opening band of every inner page: breadcrumb, header, primary action, and the toy train at its foot. */
export function PageHero({
  crumb,
  title,
  lede,
  aside,
}: {
  crumb: string;
  title: string;
  lede?: string;
  aside?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-accent-soft">
      <Container className="relative pt-6 pb-8 lg:pt-10 lg:pb-12">
        <nav aria-label="Breadcrumb" className="text-sm text-muted">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link to="/" className="inline-flex min-h-11 items-center hover:text-accent">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-medium text-fg">
              {crumb}
            </li>
          </ol>
        </nav>

        <div className="mt-4 grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <Heading level={1} size="5xl" className="max-w-3xl tracking-[-0.03em] text-fg">
              {title}
            </Heading>
            {lede ? <p className="mt-4 max-w-[60ch] text-lg text-fg text-pretty">{lede}</p> : null}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button asChild size="md">
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon /> Message on WhatsApp
                </a>
              </Button>
              <Button asChild variant="outline" size="md">
                <a href={practice.phoneHref} className="tabular-nums">
                  <PhoneIcon /> {practice.phone}
                </a>
              </Button>
            </div>
          </div>
          {aside ? <div className="lg:col-span-5">{aside}</div> : null}
        </div>
      </Container>
      <ToyTrain />
    </section>
  );
}
