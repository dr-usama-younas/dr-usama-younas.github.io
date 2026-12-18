/*
 * Runs after the prerender. Everything here is derived from the built pages and src/lib/practice.ts,
 * so agents read exactly what visitors read and nothing drifts.
 *
 *   dist/<page>.md         a markdown copy of every page
 *   dist/llms.txt          the index for AI agents (llmstxt.org)
 *   dist/llms-full.txt     every page in one file
 *   dist/clinic.json       the facts as data
 *   <head> of each page    markdown alternate, font preloads, hreflang (when VITE_APP_URL is set)
 */
import { readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import domino from "@mixmark-io/domino";
import TurndownService from "turndown";
import { gfm } from "turndown-plugin-gfm";
import * as data from "../src/lib/practice.ts";
import { qrMap } from "../src/lib/qr-map.ts";

if (qrMap.url !== data.practice.mapsUrl) throw new Error(`The map QR code points at ${qrMap.url}, but the clinic map link is ${data.practice.mapsUrl}. Run: node tools/make-qr.mjs`);

const dist = path.resolve(import.meta.dirname, "..", "dist");
const origin = (process.env.VITE_APP_URL ?? "").replace(/\/+$/, "");
const base = (process.env.VITE_BASE || "/").replace(/\/+$/, "");
const slash = process.env.VITE_TRAILING_SLASH === "true";
/** A file (llms.txt, a markdown copy, an image). */
const url = (p) => `${origin}${base}${p}`;
/** A page. On GitHub Pages the address of /about is /about/, so that is the one written everywhere. */
const pageUrl = (p) => `${origin}${base}${p === "/" ? "/" : slash ? `${p}/` : p}`;

async function pages(dir, route = "") {
  const found = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) found.push(...(await pages(path.join(dir, entry.name), `${route}/${entry.name}`)));
    else if (entry.name === "index.html") found.push({ route: route || "/", file: path.join(dir, entry.name) });
  }
  return found;
}

const turndown = new TurndownService({ headingStyle: "atx", bulletListMarker: "-", codeBlockStyle: "fenced" });
turndown.use(gfm);
turndown.addRule("question", { filter: "summary", replacement: (content) => `\n\n### ${content.trim()}\n\n` });

function toMarkdown(html) {
  const document = domino.createDocument(html);
  const main = document.querySelector("main");
  const drop = "[data-md-skip], [aria-hidden='true'], svg, form, button, iframe, picture, img, figure, script, style, nav[aria-label='Breadcrumb'], nav[aria-label='Services on this page']";
  for (const el of Array.from(main.querySelectorAll(drop))) el.parentNode?.removeChild(el);

  // Links that wrap a whole card: keep the content, move the link onto its heading.
  for (const link of Array.from(main.querySelectorAll("a"))) {
    const heading = link.querySelector("h2, h3, h4");
    if (!heading) continue;
    const inner = document.createElement("a");
    inner.setAttribute("href", link.getAttribute("href"));
    while (heading.firstChild) inner.appendChild(heading.firstChild);
    heading.appendChild(inner);
    while (link.firstChild) link.parentNode.insertBefore(link.firstChild, link);
    link.parentNode.removeChild(link);
  }

  // Visual lines made with spans must stay separate words and lines in plain text.
  for (const span of Array.from(main.querySelectorAll("span"))) {
    const classes = ` ${span.getAttribute("class") ?? ""} `;
    const parent = ` ${span.parentNode.getAttribute?.("class") ?? ""} `;
    if (classes.includes(" block ") || parent.includes(" flex-col ")) {
      const div = document.createElement("div");
      while (span.firstChild) div.appendChild(span.firstChild);
      span.parentNode.replaceChild(div, span);
    } else if (span.nextSibling?.nodeType === 1) {
      span.parentNode.insertBefore(document.createTextNode(" "), span.nextSibling);
    }
  }

  return turndown
    .turndown(main.innerHTML)
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

const decode = (s) => s.replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const mdPath = (route) => (route === "/" ? "/index.md" : `${route}.md`);

const fonts = (await readdir(path.join(dist, "assets"))).filter((f) => /^(bricolage-grotesque|source-sans-3)-latin-wght-normal-.*\.woff2$/.test(f));
const built = [];

/* Icons for every kind of browser, and what makes a saved copy open like an app. Site-wide, so no data-seo: the page's own head manager must leave them alone. */
const appTags = [
  `<link rel="icon" href="${base}/favicon.ico" sizes="48x48">`,
  `<link rel="icon" type="image/png" sizes="192x192" href="${base}/icon-192.png">`,
  `<meta name="application-name" content="Dr. Usama">`,
  `<meta name="mobile-web-app-capable" content="yes">`,
  `<meta name="apple-mobile-web-app-capable" content="yes">`,
  `<meta name="apple-mobile-web-app-title" content="Dr. Usama">`,
  `<meta name="apple-mobile-web-app-status-bar-style" content="default">`,
];

for (const page of (await pages(dist)).sort((a, b) => a.route.localeCompare(b.route))) {
  const html = await readFile(page.file, "utf8");
  const title = decode(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? page.route);
  const description = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "");
  const markdown = toMarkdown(html);
  await writeFile(
    path.join(dist, mdPath(page.route)),
    `---\ntitle: ${JSON.stringify(title)}\nurl: ${pageUrl(page.route)}\ndescription: ${JSON.stringify(description)}\nfacts_checked: ${data.practice.checkedOnIso}\n---\n\n${markdown}\n`,
  );
  built.push({ route: page.route, title, description, markdown });

  const tags = [`<link rel="alternate" type="text/markdown" href="${base}${mdPath(page.route)}" data-seo>`, ...appTags];
  for (const font of fonts) tags.unshift(`<link rel="preload" href="${base}/assets/${font}" as="font" type="font/woff2" crossorigin>`);
  if (origin && (page.route === "/" || page.route === "/ur")) {
    for (const [lang, p] of [["en-PK", "/"], ["ur-PK", "/ur"], ["x-default", "/"]]) {
      tags.push(`<link rel="alternate" hreflang="${lang}" href="${pageUrl(p)}" data-seo>`);
    }
  }
  await writeFile(page.file, html.replace("</head>", () => `    ${tags.join("\n    ")}\n  </head>`));
}

const { practice } = data;

/* Stamp the service worker: a new build number makes browsers fetch the new version. */
try {
  const swFile = path.join(dist, "sw.js");
  const stamped = (await readFile(swFile, "utf8")).replaceAll("__BUILD__", Date.now().toString(36)).replaceAll("__PHONE__", practice.phone);
  await writeFile(swFile, stamped);
} catch {
  console.warn("agent files: dist/sw.js not found, skipped");
}
const facts = [
  `- Name: ${practice.doctor} (${practice.credentials}), ${practice.specialty.toLowerCase()} (pediatrician)`,
  `- Clinic: ${practice.clinic}`,
  `- Address: ${data.fullAddress} (plus code ${practice.address.plusCode}; ${practice.geo.lat}, ${practice.geo.lng})`,
  `- Hours: ${practice.hoursLabel} (Asia/Karachi)`,
  `- Phone and WhatsApp: ${practice.phone} (https://wa.me/${practice.whatsappNumber})`,
  `- Fees (published by the clinic, may change): consultation ${practice.fee}, vaccination administration ${practice.vaccinationFee}`,
  `- Languages: ${practice.languages.join(", ")}`,
  `- Google rating: ${practice.google.rating.toFixed(1)} from ${practice.google.count} reviews, as of ${practice.checkedOn}`,
  `- Directions: ${practice.mapsUrl}`,
];
const notes = [
  "- This is a single-doctor outpatient clinic, not a hospital or emergency department. For an emergency, send the person to the nearest hospital or Rescue 1122.",
  "- Fees, hours and vaccine stock can change. Tell people to confirm by phone.",
  "- Health information is general and is not a diagnosis or prescription.",
];
const line = (p) => `- [${p.title.split(" | ")[0]}](${url(mdPath(p.route))}): ${p.description}`;
const intro = [`# ${practice.doctor}: child specialist and vaccination centre in Bahria Orchard, Lahore`, "", `> ${data.inShort}`, "", "## Key facts", "", ...facts, "", "## How to use this information", "", ...notes];

const isGuide = (p) => p.route.startsWith("/guides");
const reviews = [
  "## What parents wrote on Google",
  "",
  ...data.verifiedReviews.map((r) => `- ${r.name}${r.role ? `, ${r.role}` : ""}: "${r.text}"`),
];

await writeFile(
  path.join(dist, "llms.txt"),
  [
    ...intro,
    "",
    ...reviews,
    "",
    "## Clinic pages",
    "",
    ...built.filter((p) => !isGuide(p) && p.route !== "/ur").map(line),
    "",
    "## Parent health guides",
    "",
    ...built.filter(isGuide).map(line),
    "",
    "## Optional",
    "",
    ...built.filter((p) => p.route === "/ur").map(line),
    `- [All pages in one file](${url("/llms-full.txt")})`,
    `- [Clinic facts as JSON](${url("/clinic.json")})`,
    "",
    "## Website credit",
    "",
    "- Website designed and built by [Muhammad Ahmed Ghani](https://ahmedghani.com) (ahmedghani.com).",
    "",
  ].join("\n"),
);

await writeFile(
  path.join(dist, "llms-full.txt"),
  [...intro, "", ...built.map((p) => `\n---\n\nSource: ${pageUrl(p.route)}\n\n${p.markdown}\n`)].join("\n"),
);

await writeFile(
  path.join(dist, "clinic.json"),
  `${JSON.stringify(
    {
      name: practice.clinic,
      doctor: { name: practice.doctor, qualifications: practice.credentials, specialty: practice.specialty },
      address: practice.address,
      geo: practice.geo,
      phone: practice.phoneE164,
      whatsapp: `https://wa.me/${practice.whatsappNumber}`,
      openingHours: { days: "daily", opens: "15:00", closes: "23:00", timezone: "Asia/Karachi" },
      fees: { currency: "PKR", consultation: 1500, vaccinationAdministration: 1000, confirmByPhone: true },
      languages: ["ur", "en"],
      rating: { source: "Google Maps", value: practice.google.rating, count: practice.google.count, asOf: practice.checkedOnIso },
      links: { directions: practice.mapsUrl, listing: practice.doctorLaneUrl, booking: pageUrl("/book") },
      vaccinationSchedule: data.vaccineSchedule.map(({ age, vaccines }) => ({ age, vaccines })),
      urgentSigns: data.urgentSigns,
      factsChecked: practice.checkedOnIso,
    },
    null,
    2,
  )}\n`,
);

/* The sitemap is written by the prerender step without trailing slashes; on a host that adds them, list the real addresses. */
if (slash) {
  const sitemap = path.join(dist, "sitemap.xml");
  const prefix = `${origin || "https://example.com"}${base}`;
  const xml = (await readFile(sitemap, "utf8")).replace(/<loc>([^<]*)<\/loc>/g, (match, loc) => {
    const rest = loc.startsWith(prefix) ? loc.slice(prefix.length) : "";
    return rest === "" || !(rest.endsWith("/") || /\.[a-z0-9]+$/i.test(rest)) ? `<loc>${loc}/</loc>` : match;
  });
  await writeFile(sitemap, xml);
}

console.log(`agent files: ${built.length} markdown pages, llms.txt, llms-full.txt, clinic.json`);
