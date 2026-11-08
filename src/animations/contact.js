import gsap from "gsap";
import "./setup.js";

/* ============================================================
   contact.js — Contact section scroll animations
   Every tween is an explicit fromTo with immediateRender:false
   and hard-coded end values (see skills.js for the reasoning).
   Skipped entirely under prefers-reduced-motion: main.js then
   never adds .js-anim, so everything renders final.
   ============================================================ */

export function initContactAnimations() {
  const section = document.querySelector("#contact");
  if (!section) return;
  const html = document.documentElement;
  if (!html.classList.contains("js-anim")) return;

  /* label + heading: fade up 16px, once */
  const fades = [...section.querySelectorAll("[data-contact-fade]")];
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

  /* cream panel: fade up 32px, once */
  const panel = section.querySelector("[data-contact-panel]");
  if (panel) {
    gsap.fromTo(
      panel,
      { opacity: 0, y: 32 },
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

    /* left items + form fields: stagger in 0.06s after the panel */
    const items = [...section.querySelectorAll("[data-contact-item]")];
    if (items.length) {
      gsap.fromTo(
        items,
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          ease: "power2.out",
          stagger: 0.06,
          delay: 0.2,
          immediateRender: false,
          clearProps: "opacity,transform",
          scrollTrigger: { trigger: panel, start: "top 85%", once: true }
        }
      );
    }
  }
}
