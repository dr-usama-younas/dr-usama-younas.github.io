/*
 * Checks the BUILT site against the address it will really have, before it is published.
 * The GitHub workflow runs it after the build and stops the deploy if anything is wrong.
 *
 *   VITE_APP_URL=https://name.github.io VITE_BASE=/repo/ VITE_TRAILING_SLASH=true node tools/verify-dist.mjs
 *
 * It reads the same three settings as the build. What it proves:
 *   - every page has a canonical and og:url at its real public address (base path and trailing slash included)
 *   - every link, script, stylesheet, font and image in every page starts with the base path and exists in dist/,
 *     and every link to a page is already its final address (no redirect hop on GitHub Pages)
 *   - no address of this site anywhere (pages, sitemap, robots, llms.txt, clinic.json, markdown copies,
 *     structured data) is missing the base path, and nothing points at example.com or localhost
 *   - the sitemap lists every indexable page, once, at the same address as its canonical
 *   - the install manifest's icons, screenshots and shortcuts exist, and the service worker was stamped
 */
import { access, readFile, readdir } from "node:fs/promises";
import path from "node:path";

const dist = path.resolve(import.meta.dirname, "..", "dist");
const origin = (process.env.VITE_APP_URL ?? "").replace(/\/+$/, "");
const base = (process.env.VITE_BASE || "/").replace(/\/+$/, "");
const slash = process.env.VITE_TRAILING_SLASH === "true";

const problems = [];
const fail = (where, message) => problems.push(`${where}: ${message}`);
let checks = 0;
const check = (ok, where, message) => {
  checks++;
  if (!ok) fail(where, message);
  return ok;
};

if (!origin) {
  console.error("verify-dist: VITE_APP_URL is not set, so the public addresses cannot be checked.");
  process.exit(1);
}

const exists = (file) => access(file).then(() => true, () => false);
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");

async function walk(dir, route = "") {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (entry.name === "assets" || entry.name === "screenshots") continue;
      out.push(...(await walk(path.join(dir, entry.name), `${route}/${entry.name}`)));
    } else if (entry.name === "index.html") out.push({ route: route || "/", file: path.join(dir, entry.name) });
  }
  return out;
}

/** The address a page must have. */
const expected = (route) => `${origin}${base}${route === "/" ? "/" : slash ? `${route}/` : route}`;

/** Does a root-relative URL ("/repo/about/", "/repo/assets/a.js") lead to a file in dist? */
async function resolves(url) {
  const clean = decode(url).split("#")[0].split("?")[0];
  if (base && clean !== base && !clean.startsWith(`${base}/`)) return "missing the base path";
  const rel = clean.slice(base.length) || "/";
  const target = path.join(dist, decodeURIComponent(rel));
  if (rel.endsWith("/") || !path.extname(rel)) return (await exists(path.join(target, "index.html"))) || (await exists(target)) ? null : "no such file in dist";
  return (await exists(target)) ? null : "no such file in dist";
}

const pages = await walk(dist);
const indexable = [];

for (const { route, file } of pages) {
  const html = await readFile(file, "utf8");
  const where = route === "/" ? "/" : route;
  const noindex = /<meta name="robots" content="[^"]*noindex/i.test(html);

  check(/<title>[^<]+<\/title>/.test(html), where, "no <title>");
  check((html.match(/<h1[\s>]/g) ?? []).length === 1, where, "should have exactly one <h1>");

  if (!noindex) {
    indexable.push(route);
    const canonical = decode(html.match(/<link rel="canonical" href="([^"]*)"/)?.[1] ?? "");
    check(canonical === expected(route), where, `canonical is "${canonical}", expected "${expected(route)}"`);
    const ogUrl = decode(html.match(/<meta property="og:url" content="([^"]*)"/)?.[1] ?? "");
    check(ogUrl === expected(route), where, `og:url is "${ogUrl}", expected "${expected(route)}"`);
    const ogImage = decode(html.match(/<meta property="og:image" content="([^"]*)"/)?.[1] ?? "");
    check(ogImage.startsWith(`${origin}${base}/`), where, `og:image "${ogImage}" is not under ${origin}${base}/`);
  }

  // Everything the page loads or links to by a root-relative path.
  const refs = new Set();
  for (const m of html.matchAll(/\s(?:href|src|poster)="(\/[^"]*)"/g)) if (!m[1].startsWith("//")) refs.add(m[1]);
  for (const m of html.matchAll(/\ssrcset="([^"]*)"/g)) for (const part of m[1].split(",")) {
    const u = part.trim().split(/\s+/)[0];
    if (u.startsWith("/") && !u.startsWith("//")) refs.add(u);
  }
  for (const ref of refs) {
    const problem = await resolves(ref);
    check(!problem, where, `${decode(ref)} ${problem}`);
    // A link to a page must already be in its final form, or every click and every crawler visit takes a redirect first.
    const clean = decode(ref).split("#")[0].split("?")[0];
    if (slash && !problem) check(clean.endsWith("/") || /\.[a-z0-9]+$/i.test(clean), where, `link ${decode(ref)} would be redirected to ${clean}/`);
  }
  check(!/example\.com|localhost|127\.0\.0\.1/.test(html), where, "mentions example.com or localhost");

  // Structured data must parse and keep the base path.
  for (const block of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(block[1]);
      checks++;
    } catch (error) {
      fail(where, `JSON-LD does not parse: ${error.message}`);
    }
  }
}

// No address of this site, in any text file, may skip the base path.
const textFiles = [];
for (const name of ["sitemap.xml", "robots.txt", "llms.txt", "llms-full.txt", "clinic.json", "site.webmanifest"]) if (await exists(path.join(dist, name))) textFiles.push(path.join(dist, name));
for (const { file } of pages) textFiles.push(file, file.replace(/(\/|^)index\.html$/, "").replace(/\/$/, "") + ".md");
const ownAddress = new RegExp(`${escape(origin)}(/[^"'<>\\s)\\\\]*)?`, "g");
for (const file of textFiles) {
  if (!(await exists(file))) continue;
  const text = await readFile(file, "utf8");
  for (const m of text.matchAll(ownAddress)) {
    const rest = m[1] ?? "";
    const ok = !base || rest === base || rest.startsWith(`${base}/`) || rest.startsWith(`${base}#`);
    if (!ok) {
      fail(path.relative(dist, file) || "/", `address "${m[0]}" is missing the base path ${base}`);
      break;
    }
  }
  if (/example\.com/.test(text)) fail(path.relative(dist, file), "mentions example.com");
}
checks += textFiles.length;

// Sitemap, robots, agent files.
const sitemap = await readFile(path.join(dist, "sitemap.xml"), "utf8");
const locs = [...sitemap.matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => decode(m[1]));
check(locs.length === indexable.length, "sitemap.xml", `lists ${locs.length} pages, the site has ${indexable.length} indexable ones`);
for (const route of indexable) check(locs.includes(expected(route)), "sitemap.xml", `does not list ${expected(route)}`);
check(new Set(locs).size === locs.length, "sitemap.xml", "lists a page twice");
const robots = await readFile(path.join(dist, "robots.txt"), "utf8");
check(robots.includes(`Sitemap: ${origin}${base}/sitemap.xml`), "robots.txt", "does not point at the sitemap's real address");
const llms = await readFile(path.join(dist, "llms.txt"), "utf8");
check(llms.includes(`${origin}${base}/`), "llms.txt", "has no absolute links");
check(await exists(path.join(dist, "404.html")), "404.html", "missing");

// Installable app.
const manifest = JSON.parse(await readFile(path.join(dist, "site.webmanifest"), "utf8"));
const listed = [...(manifest.icons ?? []), ...(manifest.screenshots ?? []), ...(manifest.shortcuts ?? []).flatMap((s) => s.icons ?? [])];
for (const item of listed) check(await exists(path.join(dist, item.src.replace(/^\.\//, ""))), "site.webmanifest", `${item.src} is missing`);
for (const shortcut of manifest.shortcuts ?? []) check(await exists(path.join(dist, shortcut.url.replace(/^\.\//, "").split("?")[0], "index.html")), "site.webmanifest", `shortcut ${shortcut.url} leads nowhere`);
const worker = await readFile(path.join(dist, "sw.js"), "utf8");
check(!/__BUILD__|__PHONE__/.test(worker), "sw.js", "was not stamped by the build");

if (problems.length) {
  console.error(`\nverify-dist: ${problems.length} problem(s) in the built site (${origin}${base || "/"}):`);
  for (const problem of problems.slice(0, 40)) console.error(`  - ${problem}`);
  if (problems.length > 40) console.error(`  ... and ${problems.length - 40} more`);
  process.exit(1);
}
console.log(`verify-dist: ${pages.length} pages, ${checks} checks passed for ${origin}${base || "/"}${slash ? " (trailing slashes)" : ""}`);
