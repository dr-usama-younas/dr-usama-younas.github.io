import { useParams } from "react-router";
import { IllnessArt } from "@/components/art/illness";
import { Section } from "@/components/core/Section";
import { Seo } from "@/components/core/Seo";
import { ClosingCta } from "@/components/site/ClosingCta";
import { FaqList } from "@/components/site/FaqList";
import { GuideCards } from "@/components/site/GuideCards";
import { PageHero } from "@/components/site/PageHero";
import { NotFound } from "@/pages/NotFound";
import { parentGuides, practice } from "@/lib/practice";
import { breadcrumbJsonLd, faqJsonLd, medicalPageJsonLd } from "@/lib/seo";

const h2 = "font-display text-2xl font-semibold tracking-tight text-fg sm:text-3xl";

function List({ items, urgent = false }: { items: string[]; urgent?: boolean }) {
  return (
    <ul className={urgent ? "mt-4 rounded-xl bg-coral-soft px-5 py-2" : "mt-4 border-t border-line"}>
      {items.map((item) => (
        <li key={item} className={urgent ? "border-b border-fg/10 py-3 text-base font-semibold text-fg last:border-b-0" : "border-b border-line py-3 text-base text-fg"}>
          {item}
        </li>
      ))}
    </ul>
  );
}

export function Guide() {
  const { slug } = useParams();
  const guide = parentGuides.find((g) => g.slug === slug);
  if (!guide) return <NotFound />;
  const path = `/guides/${guide.slug}`;

  return (
    <>
      <Seo
        title={guide.seoTitle}
        description={guide.description}
        type="article"
        jsonLd={[
          medicalPageJsonLd({ path, name: guide.title, description: guide.description, condition: guide.condition }),
          faqJsonLd(guide.faqs),
          breadcrumbJsonLd([{ name: "Parent guides", path: "/guides" }, { name: guide.condition, path }]),
        ]}
      />
      <PageHero
        crumb={guide.condition}
        title={guide.title}
        lede={guide.answer}
        aside={
          <div className="art-host flex justify-center">
            <IllnessArt slug={guide.slug} className="size-56 lg:size-72" />
          </div>
        }
      />

      <Section>
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className={h2}>Signs to look for</h2>
            <List items={guide.signs} />
          </div>
          <div>
            <h2 className={h2}>Care at home</h2>
            <List items={guide.homeCare} />
          </div>
        </div>
      </Section>

      <Section tone="surface">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className={h2}>Get medical help urgently if</h2>
            <List items={guide.urgent} urgent />
            <p className="mt-4 text-base text-muted">Go to the nearest hospital or call Rescue 1122.</p>
          </div>
          <div>
            <h2 className={h2}>Vaccine and prevention</h2>
            <p className="mt-4 max-w-[60ch] text-lg text-fg text-pretty">{guide.prevention}</p>
            <h2 className={`${h2} mt-10`}>Questions</h2>
            <FaqList items={guide.faqs} className="mt-4" />
          </div>
        </div>
      </Section>

      <Section>
        <div className="max-w-3xl rounded-lg border border-line p-6">
          <p className="text-base text-fg">
            This is general information for parents, not a diagnosis or a prescription. A doctor should examine your child. Checked against these sources on {practice.checkedOn}:
          </p>
          <ul className="mt-3 grid gap-1">
            {guide.sources.map((source) => (
              <li key={source.url}>
                <a href={source.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-base text-accent underline underline-offset-4">
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <h2 className={`${h2} mt-12`}>Other guides</h2>
        <div className="mt-6">
          <GuideCards exclude={guide.slug} />
        </div>
      </Section>

      <ClosingCta title={`Worried it could be ${guide.condition.toLowerCase()}?`} message={`Assalam o alaikum. I have a question about ${guide.condition} symptoms in my child.`} />
    </>
  );
}
