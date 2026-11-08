import "../styles/hero.css";
import { profile, socials } from "../content.js";
import { icon, SOCIAL_ICONS } from "../icons.js";
import { button } from "../ui.js";

const GREET_MARK = "&gt;_";

/**
 * One letter per span. All spans are aria-hidden; the h1 carries
 * an aria-label with the full name so screen readers announce it.
 * The second line ends with the inline blinking underscore.
 */
function nameRow(word, withUnderscore = false) {
  return (
    `<span class="hero__name-row" aria-hidden="true">` +
    word
      .split("")
      .map((ch) => `<span class="hero__letter" data-reveal>${ch}</span>`)
      .join("") +
    (withUnderscore ? `<span class="hero__underscore" data-reveal></span>` : "") +
    `</span>`
  );
}

function socialRail() {
  return socials
    .map((social) => {
      const external = !social.url.startsWith("mailto");
      const attrs = external ? 'target="_blank" rel="noopener noreferrer"' : "";
      return (
        `<li><a class="social-link social-link--ring" href="${social.url}" aria-label="${social.name}" ${attrs}>` +
        `${icon(SOCIAL_ICONS[social.name] || "mail")}</a></li>`
      );
    })
    .join("");
}

function render() {
  const [first, ...rest] = profile.name.split(" ");
  const last = rest.join(" ");
  const [firstLine, secondLine] = last
    ? [first, last]
    : [profile.name.slice(0, Math.ceil(profile.name.length / 2)), profile.name.slice(Math.ceil(profile.name.length / 2))];

  const viewProjects = button({
    label: "View Projects",
    href: "#projects",
    variant: "primary",
    iconName: "arrow-right"
  });
  const getInTouch = button({
    label: "Get in Touch",
    href: "#contact",
    variant: "outline",
    iconName: "mail"
  });

  return `
  <section id="home" class="hero on-dark">
    <span class="pixel-cluster pixel-cluster--tl" aria-hidden="true"></span>
    <span class="pixel-cluster pixel-cluster--br hero__cluster-br" aria-hidden="true"></span>
    <div class="container hero__inner">
      <div class="hero__content">
        <p class="label hero__greet" data-hero-fade-leading data-reveal>
          <span class="hero__greet-mark">${GREET_MARK}</span> Hi, I'm
        </p>
        <h1 class="hero__name" aria-label="${profile.name}">
          ${nameRow(firstLine.toUpperCase())}
          ${nameRow(secondLine.toUpperCase(), true)}
        </h1>
        <p class="hero__role" data-hero-fade data-reveal>
          <span class="hero__brace">{</span> ${profile.title} <span class="hero__brace">}</span>
        </p>
        <p class="hero__tagline" data-hero-fade data-reveal>${profile.tagline}</p>
        <p class="hero__pitch" data-hero-fade data-reveal>${profile.pitch}</p>
        <div class="hero__actions" data-hero-fade data-reveal>
          <div class="hero__buttons">${viewProjects}${getInTouch}</div>
        </div>
        <ul class="hero__rail" data-hero-fade data-reveal>${socialRail()}</ul>
      </div>
      <div class="hero__portrait-col">
        <div class="hero__photo-wrap" data-hero-parallax>
          <span class="hero__orbit" data-reveal aria-hidden="true">
            <span class="hero__orbit-spin"><span class="hero__orbit-dot"></span></span>
          </span>
          <img
            class="hero__photo hero__blend" data-reveal
            src="${profile.photo}"
            alt="Portrait of Bhavik Jain"
            width="1000"
            height="1000"
            fetchpriority="high"
          />
          <span class="hero__plus hero__plus--1" data-reveal aria-hidden="true">+</span>
          <span class="hero__plus hero__plus--2" data-reveal aria-hidden="true">+</span>
          <span class="hero__plus hero__plus--3" data-reveal aria-hidden="true">+</span>
          <span class="hero__plus hero__plus--4" data-reveal aria-hidden="true">+</span>
        </div>
      </div>
    </div>
  </section>`;
}

export { render };
