import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* keep trigger positions accurate once assets change layout */
const refreshTriggerPositions = () => ScrollTrigger.refresh();

if (document.readyState === "complete") refreshTriggerPositions();
else window.addEventListener("load", refreshTriggerPositions, { once: true });

if (document.fonts?.ready) {
  document.fonts.ready.then(refreshTriggerPositions);
}

/* ============================================================
   data-reveal safety net
   Every element that CSS hides under .js-anim carries the
   data-reveal attribute (see AGENTS.md). revealFallback()
   force-reveals any such element that should already be on
   screen but is still at opacity 0 — i.e. when a tween never
   ran. Elements below the fold are left for their ScrollTrigger.
   ============================================================ */

const REDUCED_MOTION = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* instant reveal used by error handlers and teardown paths */
export function revealSection(selector) {
  const root = selector ? document.querySelector(selector) : null;
  const nodes = root
    ? [...root.querySelectorAll("[data-reveal]"), ...(root.matches("[data-reveal]") ? [root] : [])]
    : [...document.querySelectorAll("[data-reveal]")];
  nodes.forEach((el) => {
    el.dataset.revealed = "true";
    gsap.to(el, {
      opacity: 1,
      x: 0,
      y: 0,
      duration: 0.4,
      overwrite: "auto",
      clearProps: "opacity,transform"
    });
  });
}

function shouldReveal(el) {
  if (el.dataset.revealed === "true") return false;
  if (gsap.getProperty(el, "opacity") >= 0.05) return false;

  /* reveal when the element's section is in view or already
     scrolled past (its top above the viewport bottom + 200px) */
  const section = el.closest("section") || el;
  const rect = section.getBoundingClientRect();
  return rect.top <= window.innerHeight + 200;
}

function runRevealFallback() {
  if (REDUCED_MOTION()) return;
  document.querySelectorAll("[data-reveal]").forEach((el) => {
    if (!shouldReveal(el)) return;
    el.dataset.revealed = "true";
    gsap.to(el, {
      opacity: 1,
      x: 0,
      y: 0,
      duration: 0.4,
      ease: "power1.out",
      overwrite: "auto",
      clearProps: "opacity,transform"
    });
  });
}

let fallbackArmed = false;

export function revealFallback() {
  if (fallbackArmed || REDUCED_MOTION()) return;
  fallbackArmed = true;

  /* run once the page has loaded, fonts are in, and 2.5s passed */
  const afterLoad =
    document.readyState === "complete"
      ? Promise.resolve()
      : new Promise((resolve) =>
          window.addEventListener("load", resolve, { once: true })
        );
  const afterFonts = document.fonts?.ready
    ? document.fonts.ready.catch(() => {})
    : Promise.resolve();

  Promise.all([afterLoad, afterFonts]).then(() => {
    window.setTimeout(runRevealFallback, 2500);
  });

  /* and on every re-layout of the triggers + the first scroll */
  ScrollTrigger.addEventListener("refresh", runRevealFallback);
  window.addEventListener("scroll", runRevealFallback, { once: true, passive: true });
}
