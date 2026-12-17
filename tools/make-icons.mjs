/*
 * Draws every icon of the site from two SVG sources and writes them to public/:
 *   favicon.svg, favicon.ico (16, 32, 48)         the bold mark, readable at tab size
 *   icon-192.png, icon-512.png                    the detailed mark on rounded blue, "any" purpose
 *   icon-maskable-192.png, icon-maskable-512.png  full-bleed blue with the mark inside the safe zone
 *   apple-touch-icon.png (180)                    full-bleed, iOS rounds the corners itself
 * Run: node tools/make-icons.mjs
 */
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const out = path.resolve(import.meta.dirname, "..", "public");
mkdirSync(out, { recursive: true });

const BLUE = "#0b5fd0";
const WHITE = "#ffffff";
const SUN = "#fabb3a";

/* Detailed mark: an open outline heart holding a small solid one. For 120 px and up. */
const detailed = `
  <path d="M24 39C14.5 33 8 26.5 8 19.2c0-5.1 3.8-8.7 8.4-8.7 3.4 0 6.2 1.9 7.6 4.7 1.4-2.8 4.2-4.7 7.6-4.7 4.6 0 8.4 3.6 8.4 8.7" fill="none" stroke="${WHITE}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M30.5 37.2c-4.5-3-7.3-5.8-7.3-9.2 0-2.4 1.8-4.1 4-4.1 1.5 0 2.7.8 3.3 2.100.6-1.300 1.800-2.100 3.300-2.100 2.200 0 4 1.700 4 4.100 0 3.400-2.800 6.200-7.300 9.200Z" fill="${SUN}"/>`;

/* Bold mark: a solid heart and a sunshine heart with a blue edge between them. For 16 to 64 px. */
const bold = `
  <path d="M24 40.500C12.500 33 6 26 6 18.300 6 12.800 10 9 15.200 9c3.600 0 6.800 2 8.800 5.300C26 11 29.200 9 32.800 9 38 9 42 12.800 42 18.300 42 26 35.500 33 24 40.500Z" fill="${WHITE}"/>
  <path d="M33.500 42.500C27.800 38.700 24 35 24 31c0-3 2.300-5.300 5.100-5.300 1.900 0 3.500 1 4.400 2.700.9-1.700 2.500-2.700 4.400-2.700 2.800 0 5.100 2.300 5.100 5.300 0 4-3.800 7.700-9.500 11.500Z" fill="${SUN}" stroke="${BLUE}" stroke-width="3" stroke-linejoin="round"/>`;

const tile = (inner, { radius = 14, size = 48 } = {}) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="${size}" height="${size}"><rect width="48" height="48" rx="${radius}" fill="${BLUE}"/>${inner}</svg>`;

const maskable = (inner) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" fill="${BLUE}"/><g transform="translate(24 24) scale(0.85) translate(-24 -24)">${inner}</g></svg>`;

const render = (svg, size) => sharp(Buffer.from(svg), { density: Math.max(72, Math.round((72 * size * 2) / 48)) }).resize(size, size).png({ compressionLevel: 9 }).toBuffer();

/* A .ico that holds PNG images, which every current browser reads. */
function ico(images) {
  const head = Buffer.alloc(6);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(images.length, 4);
  let offset = 6 + images.length * 16;
  const entries = images.map(({ size, data }) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0);
    e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt16LE(1, 4);
    e.writeUInt16LE(32, 6);
    e.writeUInt32LE(data.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += data.length;
    return e;
  });
  return Buffer.concat([head, ...entries, ...images.map((i) => i.data)]);
}

writeFileSync(path.join(out, "favicon.svg"), `${tile(bold, { size: undefined }).replace(' width="undefined" height="undefined"', "")}\n`);

const small = await Promise.all([16, 32, 48].map(async (size) => ({ size, data: await render(tile(bold), size) })));
writeFileSync(path.join(out, "favicon.ico"), ico(small));

writeFileSync(path.join(out, "icon-192.png"), await render(tile(detailed), 192));
writeFileSync(path.join(out, "icon-512.png"), await render(tile(detailed), 512));
writeFileSync(path.join(out, "icon-maskable-192.png"), await render(maskable(detailed), 192));
writeFileSync(path.join(out, "icon-maskable-512.png"), await render(maskable(detailed), 512));
writeFileSync(path.join(out, "apple-touch-icon.png"), await render(tile(detailed, { radius: 0 }), 180));

/* A contact sheet for a human to look at: each size, enlarged without smoothing. */
if (process.argv[2]) {
  const sizes = [16, 32, 48];
  const tiles = await Promise.all(sizes.map(async (s) => sharp(await render(tile(bold), s)).resize(192, 192, { kernel: "nearest" }).png().toBuffer()));
  const big = await Promise.all([render(tile(detailed), 192), render(maskable(detailed), 192), render(tile(detailed, { radius: 0 }), 180)]);
  const all = [...tiles, ...big.map((b) => sharp(b).resize(192, 192).png().toBuffer())];
  const inputs = await Promise.all(all.map((x) => Promise.resolve(x)));
  await sharp({ create: { width: inputs.length * 204, height: 204, channels: 3, background: "#e6e6e6" } })
    .composite(inputs.map((input, i) => ({ input, left: i * 204 + 6, top: 6 })))
    .png()
    .toFile(process.argv[2]);
}
console.log("icons written to", out);
