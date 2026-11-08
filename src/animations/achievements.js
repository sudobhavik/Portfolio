import gsap from "gsap";
import "./setup.js";

/* ============================================================
   achievements.js — Achievements section scroll animations
   Every tween is an explicit fromTo with immediateRender:false
   and hard-coded end values, so a .js-anim hidden state can
   never be captured as the animation's end point. Skipped
   entirely under prefers-reduced-motion: main.js then never
   adds .js-anim, so everything renders final and the CSS
   trophy bob never starts (media query in achievements.css).
   ============================================================ */

export function initAchievementsAnimations() {
  const section = document.querySelector("#achievements");
  if (!section) return;
  const html = document.documentElement;
  if (!html.classList.contains("js-anim")) return;

  /* label + heading + lede: once */
  const fades = [...section.querySelectorAll("[data-ach-fade]")];
  if (fades.length) {
    gsap.fromTo(
      fades,
      { opacity: 0, y: 16 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "power2.out",
        stagger: 0.1,
        immediateRender: false,
        clearProps: "opacity,transform",
        scrollTrigger: { trigger: section, start: "top 80%", once: true }
      }
    );
  }

  /* highlight card slides up, once */
  const highlight = section.querySelector("[data-ach-highlight]");
  if (highlight) {
    gsap.fromTo(
      highlight,
      { opacity: 0, y: 32 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "power2.out",
        immediateRender: false,
        clearProps: "opacity,transform",
        scrollTrigger: { trigger: highlight, start: "top 85%", once: true }
      }
    );
  }

  /* regular cards slide up, staggered, once */
  const cards = [...section.querySelectorAll("[data-ach-card]")];
  if (cards.length) {
    gsap.fromTo(
      cards,
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "power2.out",
        stagger: 0.1,
        immediateRender: false,
        clearProps: "opacity,transform",
        scrollTrigger: {
          trigger: section.querySelector(".achievements__grid"),
          start: "top 85%",
          once: true
        }
      }
    );
  }
}
