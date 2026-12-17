import fontUrl from "@/styles/fonts/urdu-footer.woff2?url";

/**
 * The small Urdu font for the footer line and the language link (see tools/make-urdu-font.py). It is
 * fetched when the visitor scrolls near the footer, not at page load, so it never delays the first screen.
 */
let started = false;

export function loadUrduFont(): void {
  if (started || typeof document === "undefined" || !("fonts" in document)) return;
  started = true;
  const face = new FontFace("Urdu Footer", `url(${fontUrl}) format("woff2")`, { weight: "400", display: "swap" });
  face.load().then((loaded) => document.fonts.add(loaded)).catch(() => {
    started = false;
  });
}
