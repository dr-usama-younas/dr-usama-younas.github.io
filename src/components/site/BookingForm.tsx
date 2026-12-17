import { useMemo, useState, type FormEvent } from "react";
import { PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/art/icons";
import { Img } from "@/components/core/Img";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { assets } from "@/lib/assets";
import { practice, whatsappUrl } from "@/lib/practice";

const WHEN = ["Any time", "Today (3-11 pm)", "Tomorrow", "This week", "Just asking a question"] as const;
const REACH = ["WhatsApp", "Phone call"] as const;

interface Request {
  name: string;
  phone: string;
  age: string;
  reason: string;
  when: string;
  reach: string;
}

function compose({ name, phone, age, reason, when, reach }: Request): string {
  const lines = [
    "Assalam o alaikum. I would like to request a visit for my child.",
    "",
    name ? `Name: ${name}` : "",
    age ? `Child's age: ${age}` : "",
    phone ? `Callback number: ${phone}` : "",
    `Preferred time: ${when}`,
    `Best way to reach me: ${reach}`,
    "",
    reason ? `What is happening: ${reason}` : "",
    "",
    "(Prepared on Dr. Usama Younas clinic website)",
  ];
  return lines.filter((line, index, all) => line !== "" || (index > 0 && all[index - 1] !== "")).join("\n").trim();
}

/** WebMCP declarative attributes: an AI agent can fill this form; a person still presses send. */
const agentTool = {
  toolname: "request_clinic_visit",
  tooldescription:
    "Draft a visit request to Dr. Usama Younas's child clinic in Lahore as a WhatsApp message. The parent reviews it and sends it from their own phone.",
};

/**
 * Freeform appointment request that works without a server: composes a structured message
 * from the parent's own words and opens WhatsApp addressed to the clinic's number.
 * Nothing typed here is stored on this website.
 */
export function BookingForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [age, setAge] = useState("");
  const [reason, setReason] = useState("");
  const [when, setWhen] = useState<string>(WHEN[0]);
  const [reach, setReach] = useState<string>(REACH[0]);
  const [error, setError] = useState("");
  const [opened, setOpened] = useState(false);

  const message = useMemo(() => compose({ name, phone, age, reason, when, reach }), [name, phone, age, reason, when, reach]);

  const href = whatsappUrl(message);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Read the fields themselves: a browser agent or autofill can fill them without React noticing.
    const data = new FormData(event.currentTarget);
    const field = (key: string) => String(data.get(key) ?? "").trim();
    const sent = {
      name: field("name"),
      phone: field("phone"),
      age: field("age"),
      reason: field("reason"),
      when: field("when") || WHEN[0],
      reach: field("reach") || REACH[0],
    };
    if (!sent.name || !sent.reason) {
      setError("Please add your name and a few words about what is happening, so the clinic can help quickly.");
      return;
    }
    setName(sent.name);
    setPhone(sent.phone);
    setAge(sent.age);
    setReason(sent.reason);
    setWhen(sent.when);
    setReach(sent.reach);
    setError("");
    setOpened(true);
    window.open(whatsappUrl(compose(sent)), "_blank", "noopener,noreferrer");
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <form {...agentTool} onSubmit={onSubmit} className="grid gap-6 rounded-xl border border-line bg-bg p-6 shadow-sm sm:p-8 lg:col-span-7" noValidate>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="grid gap-2">
            <Label htmlFor="bf-name" className="text-base font-medium text-fg">
              Your name
            </Label>
            <Input
              id="bf-name"
              name="name"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Ayesha Khan"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="bf-phone" className="text-base font-medium text-fg">
              Phone number
            </Label>
            <Input
              id="bf-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="03xx xxxxxxx"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="bf-age" className="text-base font-medium text-fg">
              Child&apos;s age
            </Label>
            <Input
              id="bf-age"
              name="age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="e.g. 2 years, or 6 months"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="bf-when" className="text-base font-medium text-fg">
              When would you like to come?
            </Label>
            <select
              id="bf-when"
              name="when"
              value={when}
              onChange={(e) => setWhen(e.target.value)}
              className="h-11 w-full rounded-md border border-line bg-bg px-3 text-base text-fg transition-colors focus:border-accent"
            >
              {WHEN.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-2">
          <Label htmlFor="bf-reason" className="text-base font-medium text-fg">
            What is happening? Write freely.
          </Label>
          <Textarea
            id="bf-reason"
            name="reason"
            rows={5}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Fever since last night, not eating, a scheduled vaccine, or a weight check. Write anything you want the doctor to know."
          />
          <p className="text-sm text-muted">Include symptoms, how long they have lasted, and any medicine already given with dose.</p>
        </div>

        <fieldset className="grid gap-2.5">
          <legend className="mb-1 text-base font-medium text-fg">Best way to reach you</legend>
          <div className="flex flex-wrap gap-3">
            {REACH.map((option) => (
              <label
                key={option}
                className="inline-flex min-h-11 cursor-pointer select-none items-center gap-2.5 rounded-md border border-line bg-bg px-4 text-base font-medium text-fg transition-colors hover:border-accent/45 has-[:checked]:border-accent has-[:checked]:bg-accent-soft has-[:checked]:text-accent"
              >
                <input
                  type="radio"
                  name="reach"
                  value={option}
                  checked={reach === option}
                  onChange={() => setReach(option)}
                  className="size-4 accent-accent"
                />
                {option}
              </label>
            ))}
          </div>
        </fieldset>

        {error ? (
          <p role="alert" className="rounded-md border border-danger/40 bg-danger/5 px-4 py-3 text-base text-danger">
            {error}
          </p>
        ) : null}

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Button type="submit" size="lg">
            <WhatsAppIcon /> Send on WhatsApp
          </Button>
          <Button asChild variant="outline" size="lg">
            <a href={practice.phoneHref}>
              <PhoneIcon /> Call instead
            </a>
          </Button>
        </div>

        {opened ? (
          <p className="text-base text-fg">
            WhatsApp should have opened in a new tab. If it did not,{" "}
            <a href={href} target="_blank" rel="noopener noreferrer" className="font-medium text-accent underline underline-offset-4">
              tap here to open the same message
            </a>
            .
          </p>
        ) : null}

        <p className="max-w-[60ch] text-sm text-muted text-pretty">
          This form does not store or submit data to a server. It drafts your message and opens WhatsApp so you can send it directly from your own phone.
        </p>
      </form>

      <aside className="flex flex-col gap-5 lg:col-span-5">
        <div data-md-skip="" className="overflow-hidden rounded-xl border border-line bg-surface shadow-sm">
          <div className="flex items-center gap-3 bg-fg px-4 py-3 text-bg">
            <span className="size-11 shrink-0 overflow-hidden rounded-full">
              <Img {...assets["doctor-headshot"]} blur={undefined} sizes="44px" className="size-full" />
            </span>
            <span className="leading-tight">
              <span className="block text-base font-semibold">Dr. Usama Younas, child clinic</span>
              <span className="block text-sm text-bg/75 tabular-nums">{practice.phone}</span>
            </span>
          </div>
          <div className="p-4">
            <p className="text-sm text-muted">Your message, as it will arrive:</p>
            <pre className="mt-2 ms-auto min-h-52 whitespace-pre-wrap break-words rounded-lg rounded-tr-sm bg-secondary-soft px-4 py-3 font-sans text-base leading-relaxed text-fg">{message}</pre>
          </div>
        </div>

        <div className="rounded-xl border border-line bg-surface p-6">
          <span className="block text-sm font-semibold text-accent">Goes directly to the clinic</span>
          <a href={practice.phoneHref} className="mt-2 inline-flex min-h-11 items-center font-display text-2xl font-bold tabular-nums text-fg hover:text-accent">
            {practice.phone}
          </a>
          <p className="mt-2 text-base leading-relaxed text-muted text-pretty">
            Clinic hours are 3:00 pm to 11:00 pm every day. Outside those hours you can still send the WhatsApp message and the clinic will reply when open.
          </p>
          <a
            href={practice.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex min-h-11 items-center gap-2 text-base font-medium text-accent underline underline-offset-4 hover:text-fg"
          >
            <PinIcon /> 1054c LCO, Block C, Bahria Orchard
          </a>
        </div>
      </aside>
    </div>
  );
}
