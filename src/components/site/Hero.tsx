import { PhoneIcon, WhatsAppIcon } from "@/components/art/icons";
import { ToyTrain } from "@/components/art/ToyTrain";
import { Container } from "@/components/core/Container";
import { Img } from "@/components/core/Img";
import { Reveal } from "@/components/core/Reveal";
import { Button } from "@/components/ui/button";
import { assets } from "@/lib/assets";
import { practice, whatsappUrl } from "@/lib/practice";
import { LiveStatus } from "./LiveStatus";

/**
 * A doctor's introduction: a modest photograph beside the name, then what he does and how to reach
 * him. On a phone the photo is a small square next to the name, so all of it is on the first screen.
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden bg-accent-soft">
      <Container className="relative grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-5 pt-7 pb-6 md:grid-cols-[15rem_1fr] md:gap-x-10 md:pt-12 lg:grid-cols-[19rem_1fr] lg:gap-x-14 lg:pt-14">
        <div className="size-28 overflow-hidden rounded-xl shadow-md sm:size-36 md:row-span-2 md:aspect-[4/5] md:h-auto md:w-full">
          <Img
            {...assets["doctor-hero"]}
            sizes="(min-width: 1024px) 304px, (min-width: 768px) 240px, 220px"
            priority
            ratio="square"
            className="size-full md:aspect-[4/5]"
            /* On a phone the square is slightly zoomed so the whole head and shoulders fit; wider screens show it all. */
            imgClassName="origin-[50%_30%] scale-110 md:scale-100"
          />
        </div>

        <div className="md:self-end">
          <Reveal variant="clip" data-signature="reveal">
            <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-fg sm:text-5xl">Dr. Usama Younas</h1>
          </Reveal>
          <p className="mt-2 font-display text-lg font-semibold text-accent text-balance sm:text-2xl lg:text-3xl">
            Child specialist and vaccination centre
          </p>
        </div>

        <div className="col-span-2 md:col-span-1 md:col-start-2 md:self-start">
          <p className="max-w-[58ch] text-lg leading-relaxed text-fg text-pretty">
            Care for newborns, children and teenagers. He listens first, examines carefully and explains what it is in Urdu or English. MBBS, FCPS.
          </p>

          <div className="mt-6 hidden flex-wrap items-center gap-3 md:flex">
            <Button asChild size="lg">
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon /> Message on WhatsApp
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href={practice.phoneHref} className="tabular-nums">
                <PhoneIcon /> {practice.phone}
              </a>
            </Button>
          </div>

          <div data-md-skip="" className="mt-5">
            <LiveStatus />
          </div>
        </div>
      </Container>
      <ToyTrain />
    </section>
  );
}
