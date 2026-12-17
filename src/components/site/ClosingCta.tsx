import { PhoneIcon, WhatsAppIcon } from "@/components/art/icons";
import { Heading } from "@/components/core/Heading";
import { Img } from "@/components/core/Img";
import { Section } from "@/components/core/Section";
import { Button } from "@/components/ui/button";
import { assets } from "@/lib/assets";
import { practice, whatsappUrl } from "@/lib/practice";

/** The last thing on a page: the doctor's face, one way to message, one way to call. */
export function ClosingCta({
  title = "Worried about your child this evening?",
  body = "The clinic is open until 11:00 pm, every day. Message first if you can, call if you cannot.",
  message,
}: {
  title?: string;
  body?: string;
  message?: string;
}) {
  return (
    <Section className="bg-sun-soft">
      <div className="flex flex-col items-start gap-8 md:flex-row md:items-center md:gap-12">
        <div className="size-32 shrink-0 overflow-hidden rounded-full border-4 border-bg shadow-md md:size-36">
          <Img {...assets["doctor-headshot"]} blur={undefined} sizes="144px" className="size-full" />
        </div>
        <div>
          <Heading level={2} size="4xl" className="max-w-2xl tracking-[-0.025em] text-fg">
            {title}
          </Heading>
          <p className="mt-4 max-w-xl text-lg text-fg text-pretty">{body}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon /> WhatsApp
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href={practice.phoneHref}>
                <PhoneIcon /> Call the clinic
              </a>
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
