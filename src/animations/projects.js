import gsap from "gsap";
import "./setup.js";

/* ============================================================
   projects.js — Projects section scroll animations
   Skipped entirely under prefers-reduced-motion: main.js then
   never adds .js-anim, so everything renders final.
   ============================================================ */

export function initProjectsAnimations() {
  const section = document.querySelector("#projects");
  if (!section) return;
  const html = document.documentElement;
  if (!html.classList.contains("js-anim")) return;

  /* heading + label + lede: once */
  const fades = [...section.querySelectorAll("[data-projects-fade]")];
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

  const items = [...section.querySelectorAll("[data-projects-item]")];

  /* all project cards + More card: fade up 24px, stagger 0.12s, once */
  if (items.length) {
    gsap.fromTo(
      items,
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "power2.out",
        stagger: 0.12,
        immediateRender: false,
        clearProps: "opacity,transform",
        scrollTrigger: {
          trigger: section.querySelector(".projects__list"),
          start: "top 85%",
          once: true
        }
      }
    );

    /* cover wipe for each card (steps(6)) */
    items.forEach((item) => {
      const coverEl = item.querySelector("[data-project-cover]");
      if (coverEl) {
        gsap.fromTo(
          coverEl,
          { clipPath: "inset(0% 0% 100% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.6,
            ease: "steps(6)",
            immediateRender: false,
            clearProps: "clipPath",
            scrollTrigger: { trigger: item, start: "top 85%", once: true }
          }
        );
      }
    });
  }
}