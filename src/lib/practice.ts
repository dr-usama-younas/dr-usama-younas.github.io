/**
 * One source of truth for the practice. Every page, the structured data and the agent files
 * (llms.txt, the markdown mirrors, clinic.json) read from here or from the rendered pages.
 *
 * Practice facts: the clinic's public DoctorLane listings and its Google Maps listing.
 * Vaccine ages: Federal Directorate of Immunization, Pakistan (EPI schedule, 2023), plus the
 * HPV introduction of September 2025. Illness guidance: NHS and World Health Organization.
 * MEDICAL TEXT NEEDS DR. USAMA'S REVIEW BEFORE PUBLISHING.
 *
 * Keep this file free of imports: build tools read it directly.
 */

export const practice = {
  doctor: "Dr. Usama Younas",
  doctorUr: "ڈاکٹر اسامہ یونس",
  credentials: "MBBS, FCPS",
  specialty: "Child specialist",
  clinic: "Dr. Usama Younas (Child specialist) and Vaccination Center",
  address: {
    street: "1054c LCO, Block C",
    area: "Bahria Orchard",
    city: "Lahore",
    region: "Punjab",
    country: "Pakistan",
    plusCode: "8683+MQ Lahore",
  },
  phone: "+92 308 0945326",
  phoneE164: "+923080945326",
  phoneHref: "tel:+923080945326",
  whatsappNumber: "923080945326",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Dr.%20Usama%20Younas%20(Child%20specialist)%20and%20Vaccination%20Center%20Bahria%20Orchard%20Lahore",
  mapsEmbedUrl: "https://www.google.com/maps?q=Dr.%20Usama%20Younas%20(Child%20specialist)%20and%20Vaccination%20Center%20Bahria%20Orchard%20Lahore&z=18&output=embed",
  doctorLaneUrl: "https://doctorlane.pk/lahore/clinics/dr-usama-younas-child-specialist-lahore",
  geo: { lat: 31.3166543, lng: 74.2044169 },
  /** Daily clinic hours, Asia/Karachi. */
  hours: { open: 15, close: 23 },
  hoursLabel: "Every day, 3:00 pm to 11:00 pm",
  fee: "Rs 1,500",
  vaccinationFee: "Rs 1,000",
  vaccinationRange: "Birth to 14 years",
  languages: ["Urdu", "English"],
  /** Date the listing facts were read. Shown on the site so readers can judge freshness. */
  checkedOn: "14 December 2026",
  checkedOnIso: "2026-12-14",
  google: {
    rating: 5.0,
    count: 63,
    distribution: [
      { stars: 5, count: 63 },
      { stars: 4, count: 0 },
      { stars: 3, count: 0 },
      { stars: 2, count: 0 },
      { stars: 1, count: 0 },
    ],
    topics: [
      { label: "Child specialist", count: 7 },
      { label: "Patient listener", count: 4 },
      { label: "Careful examination", count: 3 },
      { label: "Clear explanations", count: 3 },
      { label: "Polite", count: 3 },
      { label: "Diagnosis", count: 3 },
      { label: "Friendly behaviour", count: 2 },
      { label: "Caring doctor", count: 2 },
    ],
  },
  payments: ["Cash", "Debit or credit card", "JazzCash", "Easypaisa", "Bank transfer", "Raast", "Online payment link"],
  facilities: ["Parking", "Clean washrooms", "Child friendly", "Free Wi-Fi", "Card and online payment"],
} as const;

export const fullAddress = `${practice.address.street}, ${practice.address.area}, ${practice.address.city}, ${practice.address.country}`;

/** The one-paragraph answer to "who is this and how do I reach him", used on the site and in agent files. */
export const inShort = `${practice.doctor} (${practice.credentials}) is a child specialist who runs a clinic and vaccination centre at ${fullAddress}. It is open every day, including Sunday, from 3:00 pm to 11:00 pm. A consultation is listed at ${practice.fee}. Call or WhatsApp ${practice.phone}.`;

/** A WhatsApp chat with the clinic, optionally pre-filled. */
export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${practice.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Open or closed right now for the daily 3 pm to 11 pm hours, in Lahore time. */
export function clinicStatus(now = new Date()): { open: boolean; label: string; detail: string } {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Karachi",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  }).formatToParts(now);
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? "0");
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? "0");
  const minutes = hour * 60 + minute;
  const open = minutes >= practice.hours.open * 60 && minutes < practice.hours.close * 60;
  return open
    ? { open, label: "Open now", detail: "Closes at 11:00 pm" }
    : { open, label: "Closed now", detail: minutes < practice.hours.open * 60 ? "Opens today at 3:00 pm" : "Opens tomorrow at 3:00 pm" };
}

/* ------------------------------------------------------------------ vaccination */

export interface VaccineStage {
  id: string;
  age: string;
  shortLabel: string;
  heading: string;
  vaccines: string[];
  summary: string;
  parentTip: string;
}

/** Pakistan's routine (EPI) childhood schedule. */
export const vaccineSchedule: VaccineStage[] = [
  {
    id: "birth",
    age: "At birth",
    shortLabel: "Birth",
    heading: "Due at birth",
    vaccines: ["BCG (tuberculosis)", "OPV 0 (polio drops)", "Hepatitis B, birth dose"],
    summary: "The first protection, ideally before you leave the hospital. It also starts your baby's vaccination card.",
    parentTip: "Bring the discharge papers so the doctor can see which birth doses were already given.",
  },
  {
    id: "6-weeks",
    age: "6 weeks",
    shortLabel: "6 weeks",
    heading: "Due at 6 weeks",
    vaccines: ["Pentavalent 1", "OPV 1", "PCV 1 (pneumococcal)", "Rotavirus 1"],
    summary: "Guards against diphtheria, whooping cough, tetanus, hepatitis B, Hib, pneumonia and severe rotavirus diarrhea.",
    parentTip: "A mild fever or a fussy day is common afterwards. Ask for the paracetamol dose for your baby's weight before you leave.",
  },
  {
    id: "10-weeks",
    age: "10 weeks",
    shortLabel: "10 weeks",
    heading: "Due at 10 weeks",
    vaccines: ["Pentavalent 2", "OPV 2", "PCV 2", "Rotavirus 2"],
    summary: "The second round. Rotavirus is complete after this visit.",
    parentTip: "Keep about four weeks between these early visits. If you are late, continue; you do not start again.",
  },
  {
    id: "14-weeks",
    age: "14 weeks",
    shortLabel: "14 weeks",
    heading: "Due at 14 weeks",
    vaccines: ["Pentavalent 3", "OPV 3", "PCV 3", "IPV 1 (injectable polio)"],
    summary: "Completes the early infant series and adds the first polio injection.",
    parentTip: "Dress your baby in clothes that open easily at the thighs.",
  },
  {
    id: "9-months",
    age: "9 months",
    shortLabel: "9 months",
    heading: "Due at 9 months",
    vaccines: ["MR 1 (measles and rubella)", "TCV (typhoid)", "IPV 2"],
    summary: "Measles spreads very easily and can be serious for infants. This visit also covers typhoid.",
    parentTip: "From 6 months of age you can also ask about the yearly flu vaccine.",
  },
  {
    id: "15-months",
    age: "15 months",
    shortLabel: "15 months",
    heading: "Due at 15 months",
    vaccines: ["MR 2 (measles and rubella)"],
    summary: "The second measles and rubella dose closes the gap the first one can leave.",
    parentTip: "Missed earlier doses? Bring the card anyway. A catch-up plan carries on from where you stopped.",
  },
  {
    id: "9-years",
    age: "9 years, girls",
    shortLabel: "9 years (girls)",
    heading: "Due at 9 years, for girls",
    vaccines: ["HPV (cervical cancer prevention)"],
    summary: "A single dose. It joined routine immunization in Punjab and Sindh after the September 2025 campaign.",
    parentTip: "Older daughters who missed it can ask the doctor about a catch-up dose.",
  },
];

/** Vaccines outside the free routine schedule that families often ask about. */
export const extraVaccines = [
  { name: "Influenza (flu)", when: "Every year, from 6 months" },
  { name: "Chickenpox (varicella)", when: "From 12 months, as your doctor advises" },
  { name: "Hepatitis A", when: "From 12 months, as your doctor advises" },
  { name: "Later diphtheria, tetanus, whooping cough and polio boosters", when: "Toddler and school-age years, as your doctor advises" },
] as const;

export const vaccineSources = [
  { label: "Federal Directorate of Immunization, Pakistan: immunization schedule", url: "https://www.epi.gov.pk/immunization-schedule/" },
  { label: "UNICEF Pakistan: HPV vaccine introduction, September 2025", url: "https://www.unicef.org/pakistan/press-releases/pakistan-introduces-hpv-vaccine-protect-girls-cervical-cancer-joining-150-countries" },
];

/* ------------------------------------------------------------------ services */

export interface ClinicalService {
  id: string;
  name: string;
  shortLine: string;
  intro: string;
  items: string[];
  bring: string;
}

export const clinicalServices: ClinicalService[] = [
  {
    id: "newborn",
    name: "Newborn and infant care",
    shortLine: "First feeds, weight checks, jaundice, colic and the questions of the first months.",
    intro: "The first months bring a new question every few hours. Most are normal, and the job is knowing which ones are not.",
    items: ["Feeding trouble and weight checks", "Newborn jaundice", "Colic, crying and sleep", "Nappy rash and newborn skin", "Cord and circumcision healing", "First year milestones"],
    bring: "The hospital discharge summary, the vaccination card, and a note of feeds and wet nappies.",
  },
  {
    id: "illnesses",
    name: "Fever and infections",
    shortLine: "Fever, measles, chickenpox, hand foot and mouth, ear and throat infections, rashes.",
    intro: "An examination first, then a plain explanation in Urdu or English of what is causing it and what to watch tonight.",
    items: ["Fevers and viral illnesses", "Measles, chickenpox, hand foot and mouth", "Ear pain, sore throat and tonsils", "Rashes and skin infections", "Urine discomfort and unexplained crankiness", "Flu"],
    bring: "How many days it has lasted, the highest temperature, and any medicine already given with dose and time.",
  },
  {
    id: "respiratory",
    name: "Cough and breathing",
    shortLine: "Lasting cough, chest congestion, wheeze and seasonal breathing trouble.",
    intro: "Listening to the chest properly is how an ordinary cold is told apart from a chest infection or sensitive airways.",
    items: ["Cough and congestion that will not clear", "Chest infection checks and follow-up", "Wheeze and asthma-like symptoms", "Nebuliser and inhaler technique", "Allergy and smog-season cough", "Breathing warning signs for home"],
    bring: "Any inhaler, spacer or syrup used recently, and whether the cough is worse at night.",
  },
  {
    id: "digestive",
    name: "Stomach and digestion",
    shortLine: "Diarrhea, vomiting, hydration, constipation and tummy pain.",
    intro: "With a young child the first worry is dehydration. The plan starts with fluids and clear signs to watch.",
    items: ["Diarrhea, vomiting and ORS plans", "Stomach pain, reflux and constipation", "Worms and repeat tummy trouble", "Feeding again after an illness", "Checking hydration in infants", "When a stool test helps"],
    bring: "How many loose stools or vomits, what your child has drunk, and how often they passed urine.",
  },
  {
    id: "growth",
    name: "Growth and nutrition",
    shortLine: "Height and weight charts, starting solids, picky eating and vitamins.",
    intro: "Growth is followed over time on a chart, not guessed at a glance.",
    items: ["Height, weight and head size", "Starting solids", "Picky eating and low appetite", "Iron and vitamin D", "Underweight and overweight children", "School-age growth and energy"],
    bring: "Earlier weights from the vaccination card, what your child ate over three days, and any supplements.",
  },
  {
    id: "vaccination",
    name: "Vaccination",
    shortLine: "Childhood vaccines from birth to 14 years, boosters and catch-up plans.",
    intro: "The vaccination centre is in the same clinic, open the same hours, 3 pm to 11 pm every day.",
    items: ["The routine childhood schedule", "Measles-rubella, chickenpox and flu shots", "Catch-up plans without restarting", "A check before every shot", "Fever and comfort advice after", "Card updates, or a new card"],
    bring: "The vaccination card and any earlier prescription.",
  },
];

/** Signs that should not wait for an appointment. General guidance for any child. */
export const urgentSigns = [
  "Difficult or fast breathing, or ribs pulling in",
  "Blue or grey lips, tongue or face",
  "Any fever in a baby under 3 months",
  "Very sleepy, floppy or hard to wake",
  "A fit (convulsion)",
  "A rash that does not fade when pressed",
  "No urine for many hours, or sunken eyes",
  "Vomiting everything, or green vomit",
];

/* ------------------------------------------------------------------ parent guides */

export interface Qa {
  q: string;
  a: string;
}

export interface ParentGuide {
  slug: string;
  condition: string;
  title: string;
  seoTitle: string;
  description: string;
  tag: string;
  answer: string;
  signs: string[];
  homeCare: string[];
  urgent: string[];
  prevention: string;
  faqs: Qa[];
  sources: { label: string; url: string }[];
}

export const parentGuides: ParentGuide[] = [
  {
    slug: "measles",
    condition: "Measles",
    title: "Measles in children",
    seoTitle: "Measles in children: signs, care, vaccine",
    description: "How measles starts, what to do at home, when to get help fast and when the two vaccine doses are due in Pakistan.",
    tag: "Prevented by vaccine",
    answer: "Measles is a very contagious viral infection. It starts like a bad cold, with high fever, cough, runny nose and red watery eyes. A few days later a blotchy rash appears on the face and spreads down the body. It can be serious in young children.",
    signs: ["High fever with cough, runny nose and sore red eyes", "Small white spots inside the cheeks", "A blotchy rash that starts on the face and behind the ears, then spreads"],
    homeCare: ["Have a doctor examine your child rather than waiting out the rash", "Keep your child away from babies, pregnant women and anyone not vaccinated", "Offer fluids often", "Ask about vitamin A, which the World Health Organization advises for young children with suspected measles"],
    urgent: ["Fast or difficult breathing", "Very sleepy, hard to wake, or a fit", "Not drinking, or very few wet nappies", "Ear pain, or a fever that comes back after improving"],
    prevention: "Pakistan's routine schedule gives two measles-rubella (MR) doses, at 9 months and 15 months. If one was missed, ask for a catch-up.",
    faqs: [
      { q: "Is the measles vaccine free in Pakistan?", a: "The MR vaccine is part of the government's routine immunization programme and is free at government EPI centres. A private clinic may charge for giving it; this clinic lists Rs 1,000 for vaccination administration." },
      { q: "Is one dose of measles vaccine enough?", a: "One dose protects most children but not all, which is why a second dose is given at 15 months." },
    ],
    sources: [
      { label: "World Health Organization: measles fact sheet", url: "https://www.who.int/news-room/fact-sheets/detail/measles" },
      { label: "NHS: measles", url: "https://www.nhs.uk/conditions/measles/" },
    ],
  },
  {
    slug: "chickenpox",
    condition: "Chickenpox",
    title: "Chickenpox in children",
    seoTitle: "Chickenpox in children: care and vaccine",
    description: "What chickenpox looks like, safe home care, the medicines to avoid, when to get help and the vaccine.",
    tag: "Itchy rash",
    answer: "Chickenpox (varicella) is a common viral infection that causes fever and an itchy rash of red spots, which turn into fluid-filled blisters and then scab over. Most children recover at home. It spreads easily, so keep your child away from newborns, pregnant women and anyone with weak immunity.",
    signs: ["Mild fever and tiredness, then red spots", "Spots that become itchy blisters, often on the chest, back and face", "Blisters drying into scabs"],
    homeCare: ["Paracetamol for fever or discomfort, at the dose your doctor gives for your child's weight", "Do not give ibuprofen unless a doctor tells you to, as it can cause serious skin infections in chickenpox", "Never give aspirin to a child", "Keep nails short; cool baths and calamine can ease itching", "Keep your child at home until every blister has scabbed"],
    urgent: ["Skin around the blisters turns red, hot or painful", "Signs of dehydration, such as fewer wet nappies", "Very drowsy, a stiff neck, trouble breathing or unsteady walking", "A newborn, a pregnant woman or someone with weak immunity has been exposed"],
    prevention: "The chickenpox vaccine is not part of the free routine schedule. Ask about it for children over 12 months.",
    faqs: [
      { q: "How long is chickenpox contagious?", a: "From about two days before the rash appears until every spot has scabbed over, usually around five days after the rash starts." },
      { q: "Is the chickenpox vaccine available at the clinic?", a: "The clinic's published guide says a chickenpox vaccine is available and recommended. Call +92 308 0945326 first to check stock." },
    ],
    sources: [{ label: "NHS: chickenpox", url: "https://www.nhs.uk/conditions/chickenpox/" }],
  },
  {
    slug: "hand-foot-mouth-disease",
    condition: "Hand, foot and mouth disease",
    title: "Hand, foot and mouth disease in children",
    seoTitle: "Hand, foot and mouth disease in children",
    description: "Mouth ulcers and spots on hands and feet: how to keep your child drinking, what to avoid and when to see a doctor.",
    tag: "Common under age 5",
    answer: "Hand, foot and mouth disease is a common viral illness in young children. It causes fever, painful mouth ulcers and a rash of spots or blisters on the hands and feet. It usually clears on its own in 7 to 10 days. The main risk is a child who stops drinking.",
    signs: ["Sore throat, fever and not wanting to eat", "Painful mouth ulcers a few days later", "Spots or blisters on the hands, feet and sometimes the bottom"],
    homeCare: ["Small, frequent drinks to prevent dehydration", "Soft, cool food; skip spicy, salty and sour things", "Ask your doctor about paracetamol for pain, at the dose for your child's weight", "Wash hands often and do not pop blisters"],
    urgent: ["Cannot or will not drink", "Fever lasting more than 3 days", "Dry mouth, no tears or very few wet nappies", "Unusually sleepy, jerky movements or difficulty breathing"],
    prevention: "There is no routine vaccine for it in Pakistan. Handwashing and not sharing cups or towels limit the spread.",
    faqs: [
      { q: "Can my child go to school with hand, foot and mouth disease?", a: "Keep your child home while they feel unwell or have a fever, and check the school's rule, as some are stricter." },
    ],
    sources: [{ label: "NHS: hand, foot and mouth disease", url: "https://www.nhs.uk/conditions/hand-foot-mouth-disease/" }],
  },
  {
    slug: "flu",
    condition: "Flu",
    title: "Flu (influenza) in children",
    seoTitle: "Flu in children: signs, care and vaccine",
    description: "How flu differs from a cold, safe fever care, warning signs and the yearly flu vaccine for children from 6 months.",
    tag: "Yearly vaccine",
    answer: "Flu is a viral infection that comes on suddenly, with high fever, body aches, cough and tiredness, and feels much worse than a cold. Young children are more likely than older ones to get complications such as chest infections.",
    signs: ["A sudden high fever within hours", "Aching body, exhaustion and headache", "Dry cough, sore throat, sometimes ear pain"],
    homeCare: ["Rest and plenty of fluids", "Paracetamol for fever at your doctor's dose; never aspirin", "Do not combine two medicines that both contain paracetamol", "Antibiotics do not work against flu"],
    urgent: ["Fast or laboured breathing, or ribs pulling in", "Blue or grey lips", "Very drowsy or not drinking", "Flu symptoms in a baby under 6 months"],
    prevention: "A yearly flu vaccine from 6 months of age. It is not part of the free routine schedule, so ask the clinic.",
    faqs: [
      { q: "When should my child get the flu vaccine?", a: "Once a year from 6 months of age, ideally before winter. Call the clinic to check stock." },
      { q: "Why is the flu vaccine needed every year?", a: "Flu viruses change, so the vaccine is updated each season and protection from the last one fades." },
    ],
    sources: [{ label: "NHS: flu", url: "https://www.nhs.uk/conditions/flu/" }],
  },
];

/* ------------------------------------------------------------------ reviews */

export const verifiedReviews = [
  {
    name: "Muhammad Ahmed Ghani",
    role: "Senior AI Engineer (ahmedghani.com)",
    text: "He is one of the best and most knowledgeable doctor as per the experience. He knows about taking patient histories, interacting with patients, and prescribing the appropriate medication. He handles clients professionally, Allah has given shifa in his hands. I highly recommend him.",
  },
  {
    name: "Usman Yousaf",
    topic: "Patient listener",
    text: "I visited dr.usama recently. It was a very good experience. Best thing was he listened to us very patiently and checked my child in great detail. He even explained the disease in simple Urdu for us.",
  },
  {
    name: "Aisha Younas",
    topic: "Kind with children",
    text: "The doctor is very kind and patient with my child. He listens carefully, explains everything clearly, and gives helpful advice. He is polite and cooperative. Overall, we had a good experience and would recommend this doctor.",
  },
  {
    name: "Anas Raza",
    topic: "Careful examination",
    text: "Excellent child specialist. Very professional, humble, and caring. He listens carefully, examines the child properly, and explains the treatment clearly. Really satisfied with the experience. Highly recommended!",
  },
];

/* ------------------------------------------------------------------ questions */

export const homeFaq: Qa[] = [
  { q: "Where is Dr. Usama Younas's clinic?", a: `${fullAddress}. The vaccination centre is in the same clinic.` },
  { q: "What are the clinic timings?", a: "Every day, including Sunday, from 3:00 pm to 11:00 pm. Hours can change on public holidays, so a quick call helps." },
  { q: "How much is a consultation?", a: "The clinic lists Rs 1,500 for a consultation and Rs 1,000 for vaccination administration. Confirm by phone, as fees can change." },
  { q: "Do I need an appointment?", a: "Message the clinic on WhatsApp +92 308 0945326 before you come, or book through the clinic's DoctorLane listing. It helps you avoid a long wait." },
];

export const vaccinationFaq: Qa[] = [
  { q: "Which vaccines are available at this clinic?", a: "The clinic states that all vaccines from birth to 14 years are available. Stock can vary by day, so call +92 308 0945326 before travelling for a specific one." },
  { q: "My child missed a dose. Is it too late?", a: "Usually not. Missed doses are picked up from where you stopped; the series is not restarted. Bring the card and the doctor will make a catch-up plan." },
  { q: "Are childhood vaccines free in Pakistan?", a: "Vaccines in the government's routine schedule are free at government EPI centres. A private clinic may charge; this clinic lists Rs 1,000 for vaccination administration, so ask whether the vaccine itself is included. The Sehat Tahaffuz helpline, 1166, answers vaccination questions." },
  { q: "Can my child be vaccinated with a mild cold?", a: "Often yes, but it depends on how unwell your child is that day. The doctor checks first and decides." },
  { q: "What should I bring?", a: "The vaccination card, any earlier prescription and your child's weight if you know it. If the card is lost, come anyway; a new record can be started." },
];

export const allFaq: Qa[] = [
  ...homeFaq,
  { q: "Which languages does the doctor speak?", a: "Urdu and English. Describe the problem in whichever you think in, and the explanation comes back in plain words." },
  { q: "What ages does he see?", a: "Newborns, infants, children and teenagers. Vaccination runs from birth to 14 years." },
  { q: "What should I bring to the visit?", a: "The last prescription, the vaccination card, any medicine already given with dose and time, and a temperature reading or a photo of a rash if you have one." },
  { q: "How can I pay?", a: "Cash, debit or credit card, JazzCash, Easypaisa, bank transfer, Raast or an online payment link." },
  { q: "Is there parking?", a: "Yes. The clinic lists parking, clean washrooms, a child-friendly space and free Wi-Fi." },
  { q: "What if it is an emergency?", a: "Go to the nearest hospital or call Rescue 1122. The clinic is an outpatient practice, not an emergency department." },
];
