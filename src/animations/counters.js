import gsap from "gsap";
import "./setup.js";

/* ============================================================
   counters.js — impact strip scroll animations
   Final values are already in the DOM (visible text + aria-label
   on each number). With reduced motion nothing runs and the
   rendered finals stay untouched.
   ============================================================ */

export function initCounters() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return;

  const grid = document.querySelector(".impact__grid");
  const cards = [...document.querySelectorAll(".impact-card")];
  if (!grid || !cards.length) return;

  /* cards stagger in once */
  gsap.from(
    cards.map((card) => card.parentElement),
    {
      opacity: 0,
      y: 24,
      duration: 0.6,
      ease: "power2.out",
      stagger: 0.08,
      scrollTrigger: { trigger: grid, start: "top 85%", once: true }
    }
  );

  /* numbers count up from 0, once */
  cards.forEach((card) => {
    const number = card.querySelector("[data-count]");
    const text = number?.querySelector("[data-count-text]");
    if (!number || !text) return;

    const value = parseFloat(number.dataset.count);
    if (Number.isNaN(value)) return;
    const prefix = number.dataset.prefix || "";
    const suffix = number.dataset.suffix || "";

    const state = { v: 0 };
    gsap.to(state, {
      v: value,
      duration: 1.4,
      ease: "power2.out",
      scrollTrigger: { trigger: number, start: "top 85%", once: true },
      onUpdate: () => {
        text.textContent = `${prefix}${Math.round(state.v)}${suffix}`;
      }
    });
  });
}
