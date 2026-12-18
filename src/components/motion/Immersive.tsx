import { useEffect } from "react";
import { useLocation } from "react-router";

/**
 * The scroll layer of the site, written with GSAP (ScrollTrigger and SplitText).
 *
 * It is loaded after the page is already interactive and never blocks a first paint, so search
 * engines and slow phones get the plain page at full speed. Everything it moves is already in
 * the markup. With reduced motion, or without script, nothing here runs and the page is complete.
 *
 * What it does: a thin progress line, headings that rise line by line, cards that settle in turn,
 * and the clock turning into place. Short, one-time movements; nothing is scrubbed or lags behind the
 * scroll, and the doctor's photograph never moves. Only transform and opacity are animated.
 */
export function Immersive() {
  const { pathname } = useLocation();

  useEffect(() => {
    let cleanup: (() => void) | undefined;
    let cancelled = false;

    const start = async () => {
      const [{ gsap }, { ScrollTrigger }, { SplitText }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("gsap/SplitText"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger, SplitText);

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const inView = (el: Element) => el.getBoundingClientRect().top < window.innerHeight * 0.92;
        const rtl = document.documentElement.dir === "rtl" || document.documentElement.lang.startsWith("ur");

        // 1. Reading progress: a thin line across the top of the screen.
        const bar = document.querySelector<HTMLElement>("[data-fx='progress']");
        if (bar) {
          gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: true } });
        }

        // 3. Section headings rise line by line, their lead paragraph a beat later.
        document.querySelectorAll<HTMLElement>("main h2").forEach((h) => {
          if (inView(h) || rtl) return;
          const lede = h.nextElementSibling instanceof HTMLElement && h.nextElementSibling.tagName === "P" ? h.nextElementSibling : null;
          SplitText.create(h, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 105,
                duration: 0.5,
                stagger: 0.05,
                ease: "power3.out",
                scrollTrigger: { trigger: h, start: "top 96%", once: true },
              }),
          });
          if (lede) {
            gsap.from(lede, { y: 12, opacity: 0, duration: 0.45, delay: 0.05, ease: "power2.out", scrollTrigger: { trigger: h, start: "top 96%", once: true } });
          }
        });

        // 4. Cards and steps settle in turn, in groups, as each group arrives.
        const cards = Array.from(document.querySelectorAll<HTMLElement>("[data-fx='card']")).filter((el) => !inView(el));
        if (cards.length) {
          gsap.set(cards, { y: 22, opacity: 0 });
          ScrollTrigger.batch(cards, {
            start: "top 96%",
            once: true,
            onEnter: (batch) => gsap.to(batch, { y: 0, opacity: 1, duration: 0.45, stagger: 0.07, ease: "power3.out", overwrite: true }),
          });
        }

        // 5. The clock in the dark visit panel turns into place once, as it arrives.
        const clock = document.querySelector<HTMLElement>("#visit svg");
        if (clock && !inView(clock)) {
          gsap.from(clock, { rotate: -25, scale: 0.9, opacity: 0, duration: 0.7, ease: "power3.out", scrollTrigger: { trigger: clock, start: "top 92%", once: true } });
        }
      });

      cleanup = () => mm.revert();
    };

    // Wait until the page has painted and the browser is idle.
    const idle = (window as unknown as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    const handle = idle ? idle(() => void start(), { timeout: 2500 }) : window.setTimeout(() => void start(), 900);

    return () => {
      cancelled = true;
      if (idle) (window as unknown as { cancelIdleCallback?: (h: number) => void }).cancelIdleCallback?.(handle);
      else window.clearTimeout(handle);
      cleanup?.();
    };
  }, [pathname]);

  return <div data-fx="progress" aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-accent" style={{ transform: "scaleX(0)" }} />;
}
