import gsap from "gsap";
import "./setup.js";

/* ============================================================
   experience.js — Experience section scroll animations
   Skipped entirely under prefers-reduced-motion: main.js then
   never adds .js-anim, so everything renders final (line fully
   drawn, cards and nodes visible).
   ============================================================ */

export function initExperienceAnimations() {
  const section = document.querySelector("#experience");
  if (!section) return;
  const html = document.documentElement;
  if (!html.classList.contains("js-anim")) return;

  const faders = [...section.querySelectorAll("[data-xp-fade]")];
  const line = section.querySelector("[data-xp-line]");
  const entries = [...section.querySelectorAll(".experience__entry")];

  /* heading + label + lede */
  if (faders.length) {
    gsap.from(faders, {
      opacity: 0,
      y: 16,
      duration: 0.5,
      ease: "power2.out",
      stagger: 0.1,
      scrollTrigger: { trigger: section, start: "top 80%", once: true }
    });
  }

  /* dashed line draws itself across the timeline height (scrub) */
  if (line && entries.length) {
    gsap.fromTo(
      line,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: ".experience__entries",
          start: "top 75%",
          end: "bottom 75%",
          scrub: true
        }
      }
    );
  }

  /* per entry: card slides in, node pops — once, as it enters */
  entries.forEach((entry) => {
    const card = entry.querySelector("[data-xp-card]");
    const node = entry.querySelector("[data-xp-node]");
    const tl = gsap.timeline({
      scrollTrigger: { trigger: entry, start: "top 85%", once: true }
    });
    if (card) tl.from(card, { opacity: 0, x: 24, duration: 0.5, ease: "power2.out" }, 0);
    if (node) tl.from(node, { opacity: 0, scale: 0.6, duration: 0.35, ease: "back.out(2)" }, 0.1);
  });
}
