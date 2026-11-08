import gsap from "gsap";
import "./setup.js";

/* ============================================================
   skills.js — Skills section scroll animations
   Every tween is an explicit fromTo with immediateRender:false
   and hard-coded end values: the "to" side is NEVER captured
   from the element's computed style, so a .js-anim hidden state
   can never bleed in as the animation's end point. Skipped
   entirely under prefers-reduced-motion: main.js then never
   adds .js-anim, so everything renders final.
   ============================================================ */

export function initSkillsAnimations() {
  const section = document.querySelector("#skills");
  if (!section) return;
  const html = document.documentElement;
  if (!html.classList.contains("js-anim")) return;

  /* label + heading + lede: once */
  const fades = [...section.querySelectorAll("[data-skills-fade]")];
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

  /* logo-wall tiles pop in with a 0.05s stagger */
  const wallTiles = [...section.querySelectorAll("[data-skills-wall] [data-reveal]")];
  const wall = section.querySelector("[data-skills-wall]");
  if (wall && wallTiles.length) {
    gsap.fromTo(
      wallTiles,
      { opacity: 0, scale: 0.8 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.4,
        ease: "power2.out",
        stagger: 0.05,
        immediateRender: false,
        clearProps: "opacity,transform",
        scrollTrigger: { trigger: wall, start: "top 85%", once: true }
      }
    );
  }

  /* spec panel slides up, once */
  const panel = section.querySelector(".skills__panel");
  if (panel) {
    gsap.fromTo(
      panel,
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "power2.out",
        immediateRender: false,
        clearProps: "opacity,transform",
        scrollTrigger: { trigger: panel, start: "top 85%", once: true }
      }
    );
  }

  /* rows stagger in 0.1s apart, sliding in from the left */
  const rows = [...section.querySelectorAll("[data-skills-row]")];
  if (rows.length) {
    gsap.fromTo(
      rows,
      { opacity: 0, x: -16 },
      {
        opacity: 1,
        x: 0,
        duration: 0.5,
        ease: "power2.out",
        stagger: 0.1,
        immediateRender: false,
        clearProps: "opacity,transform",
        scrollTrigger: {
          trigger: section.querySelector(".skills__rows"),
          start: "top 85%",
          once: true
        }
      }
    );
  }

  /* each row's chips pop in with a 0.03s stagger when the row enters */
  rows.forEach((row) => {
    const chips = [...row.querySelectorAll(".skills-chip")];
    if (!chips.length) return;
    gsap.fromTo(
      chips,
      { opacity: 0, y: 8 },
      {
        opacity: 1,
        y: 0,
        duration: 0.3,
        ease: "power2.out",
        stagger: 0.03,
        delay: 0.25,
        immediateRender: false,
        clearProps: "opacity,transform",
        scrollTrigger: { trigger: row, start: "top 90%", once: true }
      }
    );
  });
}
