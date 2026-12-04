"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll reveals for the whole site — one motion language, both directions.
 *
 *  Targets   [data-reveal], children of [data-reveal-stagger], and section-heading parts
 *            ([data-heading="eyebrow" | "title" | "intro"], plus the gold "rule" that draws in).
 *  Enter     fade + 20px rise, 700ms ease-out. Starts 60px *before* the element reaches the
 *            screen, so it is already fading in as it arrives — no blank band at the bottom.
 *            Things entering together cascade 80ms apart, capped at 320ms so a big grid's
 *            last card never waits long.
 *  Back      once an element is back below the screen (scrolling up), it resets out of sight,
 *            so the reveal replays the next time it comes into view.
 *
 * 700ms is a documented optical exception to the 300ms motion cap: these are content
 * reveals during scroll, not UI chrome, and shorter ones finish before the eye lands on them.
 *
 * Nothing is hidden before JavaScript runs, and elements already on screen when the page
 * mounts stay put — so no flash, and no-JS / reduced-motion visitors see everything at once.
 * Content streamed in later (Suspense) is picked up by a MutationObserver.
 */
const STEP = 0.08;
const MAX_CASCADE = 0.32;
const ENTER = { duration: 0.7, ease: "power3.out", stagger: (i: number) => Math.min(i * STEP, MAX_CASCADE) };
const EXIT = { duration: 0.2, ease: "power2.in" };
const RISE = 20;
/** Trigger line: 60px below the bottom of the screen. */
const START = "top bottom+=60";
/** Measure after pinned sections (e.g. the home 3D hero) have added their spacing.
    batch() forwards this to each ScrollTrigger; its BatchVars type just doesn't list it. */
const AFTER_PINS = { refreshPriority: -1 } as ScrollTrigger.BatchVars;

const SELECTOR = '[data-reveal], [data-reveal-stagger] > *, [data-heading="eyebrow"], [data-heading="title"], [data-heading="intro"]';

export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const main = document.getElementById("main");
    if (!main) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const seen = new WeakSet<Element>();

      // Rendered only: Next keeps recently visited routes mounted but hidden (display: none)
      // for instant back-navigation; those are set up when they're shown again.
      const pick = (sel: string) => gsap.utils.toArray<HTMLElement>(main.querySelectorAll(sel)).filter((el) => !seen.has(el) && el.getClientRects().length > 0);

      const setup = () => {
        const fresh = pick(SELECTOR).filter((el) => !el.closest("[data-hero], [data-hero-stagger]"));
        const rules = pick('[data-heading="rule"]');
        if (!fresh.length && !rules.length) return;
        fresh.forEach((el) => seen.add(el));
        rules.forEach((el) => seen.add(el));

        // Below the fold: start hidden (off-screen, so the change is never seen).
        const below = fresh.filter((el) => !ScrollTrigger.isInViewport(el));
        if (below.length) gsap.set(below, { opacity: 0, y: RISE });
        const rulesBelow = rules.filter((el) => !ScrollTrigger.isInViewport(el));
        if (rulesBelow.length) gsap.set(rulesBelow, { scaleX: 0, transformOrigin: "left center" });

        if (fresh.length)
          ScrollTrigger.batch(fresh, {
            start: START,
            ...AFTER_PINS,
            onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, ...ENTER, overwrite: true }),
            onLeaveBack: (b) => gsap.to(b, { opacity: 0, y: RISE, ...EXIT, overwrite: true }),
          });
        if (rules.length)
          ScrollTrigger.batch(rules, {
            start: START,
            ...AFTER_PINS,
            onEnter: (b) => gsap.to(b, { scaleX: 1, transformOrigin: "left center", duration: 0.7, ease: "power2.inOut", delay: 0.05, overwrite: true }),
            onLeaveBack: (b) => gsap.to(b, { scaleX: 0, ...EXIT, overwrite: true }),
          });
        ScrollTrigger.refresh();
      };

      setup();

      // Streamed / late-mounted content.
      let raf = 0;
      const mo = new MutationObserver(() => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(setup);
      });
      mo.observe(main, { childList: true, subtree: true });

      // Re-measure whenever the page's size changes after setup (fonts, images, streamed
      // sections, accordions). Without this, trigger points measured on a taller/shorter
      // layout fire in the wrong place — e.g. content fading in after it has scrolled past.
      let timer = 0;
      let lastH = document.body.scrollHeight;
      const ro = new ResizeObserver(() => {
        const h = document.body.scrollHeight;
        if (Math.abs(h - lastH) < 2) return;
        lastH = h;
        window.clearTimeout(timer);
        timer = window.setTimeout(() => ScrollTrigger.refresh(), 150);
      });
      ro.observe(document.body);

      return () => {
        mo.disconnect();
        ro.disconnect();
        cancelAnimationFrame(raf);
        window.clearTimeout(timer);
      };
    });

    // Reverts every tween/trigger and the inline styles they set.
    return () => mm.revert();
  }, [pathname]);

  return null;
}
