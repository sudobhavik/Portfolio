import { about, profile } from "../content.js";
import { icon } from "../icons.js";
import { button } from "../ui.js";

const TERMINAL_TITLE = "bhavik@portfolio ~ whoami";

function terminalLines(termLines) {
  return (
    termLines
      .map(
        ([key, value]) =>
          `<p class="about-terminal__line" data-terminal-line data-reveal><span class="about-terminal__key">&gt; ${key}:</span> <span class="about-terminal__value">${value}</span></p>`
      )
      .join("") +
    `<p class="about-terminal__line" data-terminal-line data-reveal><span class="about-terminal__key">&gt;</span><span class="about-terminal__cursor" aria-hidden="true"></span></p>`
  );
}

function render() {
  const paragraphs = (about.paragraphs || [])
    .map((p) => `<p class="about__para" data-about-para data-reveal>${p}</p>`)
    .join("");

  const resumeButton =
    profile.resumeUrl && profile.resumeUrl !== "TODO"
      ? button({
          label: "Download Resume",
          href: profile.resumeUrl,
          variant: "outline",
          iconName: "download",
          external: true,
          small: true
        })
      : "";

  const talkLink =
    `<a class="about__talk" href="#contact">Let's talk ${icon("arrow-right", 16)}</a>`;

  const termData = [
    ["name", profile.name],
    ["role", profile.title],
    ["location", profile.location],
    ["focus", profile.tagline],
    ["status", "Open to opportunities"]
  ].filter(([, value]) => value && value !== "TODO");

  const focusCards = (about.focus || [])
    .map(
      (item) => `
      <li data-reveal>
        <span class="shadow-hard">
          <div class="notch-lg ring-lg focus-card" data-focus-card>
            <span class="focus-card__icon" aria-hidden="true">${icon(item.icon, 28)}</span>
            <h3 class="focus-card__title">${item.title}</h3>
            <p class="focus-card__text">${item.text}</p>
          </div>
        </span>
      </li>`
    )
    .join("");

  return `
  <section id="about" class="about on-dark">
    <span class="pixel-cluster pixel-cluster--tr" aria-hidden="true"></span>
    <span class="pixel-cluster pixel-cluster--bl" aria-hidden="true"></span>
    <div class="container">
      <div class="about__grid">
        <div class="about__intro">
          <p class="label about__label" data-about-fade data-reveal><span class="about__label-mark">//</span> 01 / About</p>
          <h2 class="section-heading" data-about-fade data-reveal>About me</h2>
          <div class="about__copy">${paragraphs}</div>
          <div class="about__actions" data-about-fade data-reveal>${resumeButton}${talkLink}</div>
        </div>
        <div class="about__side">
          <span class="shadow-hard">
            <div class="notch-lg ring-lg about-terminal" data-reveal>
              <div class="about-terminal__bar">
                <span class="about-terminal__dot about-terminal__dot--1" aria-hidden="true"></span>
                <span class="about-terminal__dot about-terminal__dot--2" aria-hidden="true"></span>
                <span class="about-terminal__dot about-terminal__dot--3" aria-hidden="true"></span>
                <span class="about-terminal__title">${TERMINAL_TITLE}</span>
              </div>
              <div class="about-terminal__body">${terminalLines(termData)}</div>
            </div>
          </span>
        </div>
      </div>
      <ul class="about__focus" aria-label="Focus areas">${focusCards}</ul>
    </div>
  </section>`;
}

export { render };
