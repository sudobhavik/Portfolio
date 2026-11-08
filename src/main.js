import "@fontsource/pixelify-sans/400.css";
import "@fontsource/pixelify-sans/600.css";
import "@fontsource/outfit/400.css";
import "@fontsource/outfit/500.css";
import "@fontsource/outfit/600.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";

import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/utilities.css";
import "./styles/pixel.css";
import "./styles/components.css";
import "./styles/about.css";
import "./styles/experience.css";
import "./styles/projects.css";
import "./styles/skills.css";
import "./styles/achievements.css";
import "./styles/contact.css";

import "./animations/setup.js";
import "./content.js";

import { render as renderNav, init as initNav } from "./sections/nav.js";
import { render as renderHero } from "./sections/hero.js";
import { render as renderImpact } from "./sections/impact.js";
import { render as renderAbout } from "./sections/about.js";
import { render as renderExperience, init as initExperienceUI } from "./sections/experience.js";
import { render as renderProjects } from "./sections/projects.js";
import { render as renderSkills } from "./sections/skills.js";
import { render as renderAchievements } from "./sections/achievements.js";
import { render as renderContact, init as initContact } from "./sections/contact.js";
import { render as renderFooter, init as initFooter } from "./sections/footer.js";
import { initHeroAnimations } from "./animations/hero.js";
import { initCounters } from "./animations/counters.js";
import { initAboutAnimations } from "./animations/about.js";
import { initExperienceAnimations } from "./animations/experience.js";
import { initProjectsAnimations } from "./animations/projects.js";
import { initSkillsAnimations } from "./animations/skills.js";
import { initAchievementsAnimations } from "./animations/achievements.js";
import { initContactAnimations } from "./animations/contact.js";
import { revealSection, revealFallback } from "./animations/setup.js";

/* intro elements start hidden under .js-anim (see hero.css);
   the hero timeline removes the class when it finishes. With
   reduced motion the class is never added, so everything
   renders in its final state. */
const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
if (!reduceMotionQuery.matches) document.documentElement.classList.add("js-anim");

const app = document.querySelector("#app");

app.innerHTML = `
  ${renderNav()}
  <main id="main">
    ${renderHero()}
    ${renderImpact()}
    ${renderAbout()}
    ${renderExperience()}
    ${renderProjects()}
    ${renderSkills()}
    ${renderAchievements()}
    ${renderContact()}
  </main>
  ${renderFooter()}
`;

/* ============================================================
   init calls — every init runs in its own try/catch so one
   failure can never prevent the others from running. On error
   the section's [data-reveal] content is force-revealed by
   revealSection (setup.js) so content is never left invisible.
   ============================================================ */

const safeInit = (name, fn, sectionSelector = null) => {
  try {
    fn();
  } catch (error) {
    console.error(`[init] ${name} failed — revealing its content as fallback:`, error);
    if (sectionSelector) revealSection(sectionSelector);
  }
};

safeInit("nav", initNav);
safeInit("footer", initFooter);
safeInit("experienceUI", initExperienceUI, "#experience");
safeInit("contact", initContact, "#contact");
safeInit("heroAnimations", initHeroAnimations, "#home");
safeInit("counters", initCounters, "#impact");
safeInit("aboutAnimations", initAboutAnimations, "#about");
safeInit("experienceAnimations", initExperienceAnimations, "#experience");
safeInit("projectsAnimations", initProjectsAnimations, "#projects");
safeInit("skillsAnimations", initSkillsAnimations, "#skills");
safeInit("achievementsAnimations", initAchievementsAnimations, "#achievements");
safeInit("contactAnimations", initContactAnimations, "#contact");

/* global safety net: force-reveal anything still hidden after
   load + fonts + 2.5s, on ScrollTrigger refresh and first scroll */
revealFallback();
