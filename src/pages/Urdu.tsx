import { PhoneIcon, WhatsAppIcon } from "@/components/art/icons";
import { Container } from "@/components/core/Container";
import { Link } from "@/components/core/Link";
import { Seo } from "@/components/core/Seo";
import { Button } from "@/components/ui/button";
import { practice, whatsappUrl } from "@/lib/practice";
import { breadcrumbJsonLd, clinicJsonLd } from "@/lib/seo";

/* URDU TEXT NEEDS DR. USAMA'S REVIEW BEFORE PUBLISHING. */

const services = ["نوزائیدہ اور شیر خوار بچوں کی دیکھ بھال", "بخار اور انفیکشن", "کھانسی اور سانس کی تکلیف", "اسہال، الٹی اور پیٹ کے مسائل", "بچے کا وزن، قد اور خوراک", "پیدائش سے 14 سال تک حفاظتی ٹیکے"];

const urgent = ["سانس لینے میں دشواری یا پسلیاں چلنا", "ہونٹ یا زبان کا نیلا ہونا", "3 ماہ سے کم عمر بچے کو بخار", "بہت زیادہ غنودگی یا جاگنے میں مشکل", "جھٹکے لگنا", "کئی گھنٹوں تک پیشاب نہ آنا", "ہر چیز الٹ دینا یا سبز رنگ کی الٹی"];

const h2 = "text-2xl font-semibold leading-[2] text-fg";
const row = "border-b border-line py-2 text-lg leading-[2.2] text-fg";

export function Urdu() {
  return (
    <>
      <Seo
        title="بچوں کے ماہر ڈاکٹر، بحریہ آرچرڈ لاہور"
        description="ڈاکٹر اسامہ یونس، بچوں کے ماہر ڈاکٹر اور حفاظتی ٹیکوں کا مرکز، بحریہ آرچرڈ لاہور۔ روزانہ دوپہر 3 سے رات 11 بجے تک۔ فون 03080945326۔"
        jsonLd={[clinicJsonLd(), breadcrumbJsonLd([{ name: "اردو", path: "/ur" }])]}
      />
      <div lang="ur" dir="rtl" className="font-urdu">
        <section className="bg-accent-soft">
          <Container className="py-12 lg:py-16">
            <h1 className="max-w-3xl text-4xl font-bold leading-[2.1] text-fg">ڈاکٹر اسامہ یونس: بچوں کے ماہر ڈاکٹر، بحریہ آرچرڈ لاہور</h1>
            <p className="mt-4 max-w-2xl text-xl leading-[2.4] text-fg">
              ایم بی بی ایس، ایف سی پی ایس۔ کلینک اور حفاظتی ٹیکوں کا مرکز روزانہ، اتوار سمیت، دوپہر 3 بجے سے رات 11 بجے تک کھلا رہتا ہے۔ آپ اردو یا انگریزی میں بات کر سکتے ہیں۔
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <a href={whatsappUrl("السلام علیکم، مجھے اپنے بچے کے بارے میں مشورہ چاہیے۔")} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon /> واٹس ایپ پر پیغام بھیجیں
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={practice.phoneHref}>
                  <PhoneIcon /> <bdi dir="ltr">{practice.phone}</bdi>
                </a>
              </Button>
            </div>
          </Container>
        </section>
        <Container className="grid gap-10 py-12 md:grid-cols-2">
          <section>
            <h2 className={h2}>ہم کن مسائل کا علاج کرتے ہیں</h2>
            <ul className="mt-4 border-t border-line">
              {services.map((s) => (
                <li key={s} className={row}>
                  {s}
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className={h2}>ان علامات میں فوراً ہسپتال جائیں</h2>
            <ul className="mt-4 rounded-lg bg-coral-soft px-5 py-2">
              {urgent.map((s) => (
                <li key={s} className="border-b border-fg/10 py-2 text-lg leading-[2.2] font-medium text-fg last:border-b-0">
                  {s}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-lg leading-[2.2] text-muted">ایمرجنسی میں ریسکیو 1122 پر کال کریں۔</p>
          </section>
          <section>
            <h2 className={h2}>پتہ</h2>
            <p className="mt-3 text-lg leading-[2.2] text-fg">1054c ایل سی او، بلاک سی، بحریہ آرچرڈ، لاہور</p>
            <a href={practice.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center text-lg font-semibold text-accent underline underline-offset-4">
              گوگل میپ پر راستہ دیکھیں
            </a>
          </section>
          <section>
            <h2 className={h2}>فیس</h2>
            <p className="mt-3 text-lg leading-[2.2] text-fg">
              معائنہ فیس: <bdi dir="ltr">Rs 1,500</bdi>
              <br />
              ویکسین لگانے کی فیس: <bdi dir="ltr">Rs 1,000</bdi>
            </p>
            <p className="mt-2 text-lg leading-[2.2] text-muted">فیس تبدیل ہو سکتی ہے، آنے سے پہلے فون پر تصدیق کر لیں۔</p>
          </section>
        </Container>
        <Container className="pb-12">
          <Link to="/" className="inline-flex min-h-11 items-center text-lg font-semibold text-accent underline underline-offset-4">
            <span lang="en" dir="ltr">
              Read this site in English
            </span>
          </Link>
        </Container>
      </div>
    </>
  );
}
