import gsap from "gsap";

/* ============================================================
   hero.js — intro timeline + portrait dissolve + parallax
   All of this is skipped under prefers-reduced-motion; main.js
   then never adds the .js-anim class, so the plain CSS state
   (everything visible) is the final state.
   ============================================================ */

/* soft dissolve on the real <img>: opacity 0 -> 1, scale
   1.04 -> 1, blur(14px) -> 0. The blur is the single allowed
   exception to the transform/opacity rule and is removed with
   clearProps as soon as it finishes. */
function startDissolve(hero) {
  const img = hero.querySelector(".hero__photo");
  if (img) {
    gsap.fromTo(
      img,
      { opacity: 0, scale: 1.04, filter: "blur(14px)" },
      {
        opacity: 1,
        scale: 1,
        filter: "blur(0px)",
        duration: 1.4,
        ease: "power2.out",
        clearProps: "filter"
      }
    );
  }

  /* orbit ring and "+" marks: opacity only, beginning ~0.3s after
     the dissolve starts, staggered by 0.1s */
  const decor = [
    ...hero.querySelectorAll(".hero__orbit"),
    ...hero.querySelectorAll(".hero__plus")
  ];
  if (decor.length) {
    gsap.to(decor, {
      opacity: 1,
      duration: 0.5,
      delay: 0.3,
      stagger: 0.1,
      ease: "power2.out"
    });
  }
}

function startParallax(hero) {
  if (!window.matchMedia("(pointer: fine)").matches) return;
  const target = hero.querySelector("[data-hero-parallax]");
  if (!target) return;

  const xTo = gsap.quickTo(target, "x", { duration: 0.6, ease: "power3.out" });
  const yTo = gsap.quickTo(target, "y", { duration: 0.6, ease: "power3.out" });

  hero.addEventListener("mousemove", (e) => {
    const relX = (e.clientX / window.innerWidth - 0.5) * 2;
    const relY = (e.clientY / window.innerHeight - 0.5) * 2;
    xTo(relX * 10);
    yTo(relY * 10);
  });
}

export function initHeroAnimations() {
  const hero = document.querySelector(".hero");
  if (!hero) return;
  const html = document.documentElement;
  if (!html.classList.contains("js-anim")) return;

  const greet = hero.querySelector(".hero__greet");
  const rows = [...hero.querySelectorAll(".hero__name-row")];
  const fades = [...hero.querySelectorAll("[data-hero-fade]")];
  const underscore = hero.querySelector(".hero__underscore");

  const tl = gsap.timeline({
    defaults: { ease: "power2.out" },
    onComplete: () => html.classList.remove("js-anim")
  });

  /* 1. greeting */
  tl.to(greet, { opacity: 1, y: 0, duration: 0.45 }, 0);

  /* 2. name types out letter by letter (55ms per letter);
     the portrait dissolve starts once the name begins typing */
  rows.forEach((row, i) => {
    tl.to(
      row.querySelectorAll(".hero__letter"),
      { opacity: 1, duration: 0.06, stagger: 0.055 },
      i === 0 ? 0.35 : ">"
    );
  });
  if (underscore) tl.to(underscore, { opacity: 1, duration: 0.1 }, ">");
  tl.add(() => startDissolve(hero), 0.35);

  /* 3. role, tagline, pitch, buttons, rail, scroll hint */
  tl.to(fades, { opacity: 1, y: 0, duration: 0.5, stagger: 0.08 }, "<0.1");

  /* mouse parallax (transform only, fine pointers) */
  startParallax(hero);
}
