import gsap from "gsap";
import "./setup.js";

/* ============================================================
   about.js — About section scroll animations
   Skipped entirely under prefers-reduced-motion: main.js then
   never adds .js-anim, so the CSS final state (everything
   visible) stands.
   ============================================================ */

export function initAboutAnimations() {
  const section = document.querySelector("#about");
  if (!section) return;
  const html = document.documentElement;
  if (!html.classList.contains("js-anim")) return;

  const faders = [...section.querySelectorAll("[data-about-fade]")];
  const paragraphs = [...section.querySelectorAll("[data-about-para]")];
  const terminal = section.querySelector(".about-terminal");
  const lines = [...section.querySelectorAll("[data-terminal-line]")];
  const focusCards = [...section.querySelectorAll("[data-focus-card]")];

  /* label + heading + actions */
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

  /* paragraphs stagger in 0.1s apart */
  if (paragraphs.length) {
    gsap.from(paragraphs, {
      opacity: 0,
      y: 16,
      duration: 0.5,
      ease: "power2.out",
      stagger: 0.1,
      scrollTrigger: { trigger: paragraphs[0].parentElement, start: "top 80%", once: true }
    });
  }

  /* terminal card fades/slides in, then its lines type in */
  if (terminal) {
    const tl = gsap.timeline({
      scrollTrigger: { trigger: terminal, start: "top 80%", once: true }
    });
    tl.from(terminal, { opacity: 0, x: 24, duration: 0.6, ease: "power2.out" });
    if (lines.length) {
      tl.from(
        lines,
        {
          opacity: 0,
          duration: 0.1,
          ease: "none",
          stagger: 0.18
        },
        "-=0.15"
      );
    }
  }

  /* focus cards stagger in */
  if (focusCards.length) {
    gsap.from(
      focusCards.map((card) => card.closest("li")),
      {
        opacity: 0,
        y: 16,
        duration: 0.5,
        ease: "power2.out",
        stagger: 0.1,
        scrollTrigger: { trigger: focusCards[0].closest("ul"), start: "top 85%", once: true }
      }
    );
  }
}
