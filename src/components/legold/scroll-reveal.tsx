import { useEffect } from "react";

// Sections below the hero fade and slide up the first time they scroll into view.
// Render it once at the end of each page (not in the root layout): its effect must run after
// that page's own markup is in place, or the editor preview reports a hydration mismatch.
// The hidden state is only ever applied here, in the browser, so content stays visible
// without JavaScript, for visitors who prefer reduced motion, and in any older browser.
const TARGETS = [
  "main > section:not(.home-hero):not(.inner-hero) .container > *",
  "main > p.container",
  "main > section > p.container",
].join(", ");

const STAGGER_MS = 80;
const MAX_STAGGER_STEPS = 5;

function isCardGroup(element: HTMLElement) {
  return element.childElementCount > 1 && /(-grid|-list)(\s|$)/.test(element.className);
}

export function ScrollReveal() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const seen = new WeakSet<Element>();
    const timers = new Set<number>();

    const intersections = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const element = entry.target as HTMLElement;
          intersections.unobserve(element);
          element.setAttribute("data-reveal", "in");
          const delay = Number.parseInt(element.style.getPropertyValue("--reveal-delay") || "0", 10);
          // Hand the element back to its own styles (hover effects) once it has settled.
          const timer = window.setTimeout(() => {
            timers.delete(timer);
            element.removeAttribute("data-reveal");
            element.style.removeProperty("--reveal-delay");
          }, delay + 900);
          timers.add(timer);
        }
      },
      // The tall top margin also settles anything a visitor jumped past (a menu link, the End key),
      // so nothing is left waiting above the screen.
      { rootMargin: "100000px 0px -8% 0px" },
    );

    const prepare = (element: HTMLElement, step: number) => {
      if (seen.has(element)) return;
      seen.add(element);
      // Already on screen (or scrolled past): leave it alone rather than flash it.
      if (element.getBoundingClientRect().top < window.innerHeight * 0.92) return;
      element.style.setProperty("--reveal-delay", `${Math.min(step, MAX_STAGGER_STEPS) * STAGGER_MS}ms`);
      element.setAttribute("data-reveal", "pending");
      intersections.observe(element);
    };

    const scan = () => {
      document.querySelectorAll<HTMLElement>(TARGETS).forEach((element) => {
        if (seen.has(element)) return;
        if (isCardGroup(element)) {
          seen.add(element);
          Array.from(element.children).forEach((child, index) => {
            if (child instanceof HTMLElement) prepare(child, index);
          });
          return;
        }
        prepare(element, 0);
      });
    };

    scan();

    return () => {
      intersections.disconnect();
      timers.forEach((timer) => window.clearTimeout(timer));
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((element) => {
        element.removeAttribute("data-reveal");
        element.style.removeProperty("--reveal-delay");
      });
    };
  }, []);

  return null;
}
