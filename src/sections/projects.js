import { projects, socials } from "../content.js";
import { icon } from "../icons.js";
import { button } from "../ui.js";

const AMP = String.fromCharCode(38);
const ESCAPE_MAP = {
  [AMP]: AMP + "amp;",
  "\u003C": AMP + "lt;",
  "\u003E": AMP + "gt;",
  "\u0022": AMP + "quot;",
  "\u0027": AMP + "#039;"
};

function escapeHtml(text) {
  return String(text).replace(/[\u0026\u003C\u003E\u0022\u0027]/g, (ch) => ESCAPE_MAP[ch]);
}

function boldPoint(text) {
  const escaped = escapeHtml(String(text));
  return escaped.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
}

function linkRow(p) {
  const links = [];
  if (p.github && p.github !== "TODO") {
    links.push(
      button({
        label: "Code",
        href: p.github,
        variant: "outline",
        iconName: "github",
        external: true,
        small: true
      })
    );
  }
  if (p.live && p.live !== "TODO") {
    links.push(
      button({
        label: "Live Demo",
        href: p.live,
        variant: "primary",
        iconName: "arrow-up-right",
        external: true,
        small: true
      })
    );
  }
  if (!links.length) return '<p class="project-card__no-links">Links coming soon</p>';
  return '<div class="project-card__links">' + links.join("") + '</div>';
}

function cover(p, displayIndex) {
  const badge =
    p.badge && p.badge !== "TODO"
      ? '<span class="project-card__badge">' + escapeHtml(p.badge) + '</span>'
      : "";

  if (p.image && p.image !== "TODO") {
    return (
      '<div class="project-card__cover" data-project-cover data-reveal>' +
      '<img class="project-card__cover-img" src="' + escapeHtml(p.image) + '" alt="' + escapeHtml(p.title) + ' screenshot" width="1280" height="560" loading="lazy">' +
      badge +
      '</div>'
    );
  }

  return (
    '<div class="project-card__cover" data-project-cover data-reveal aria-hidden="true">' +
    '<span class="project-card__icon">' + icon(p.icon, 48) + '</span>' +
    '<span class="project-card__cover-index">' + String(displayIndex + 1).padStart(2, "0") + '</span>' +
    badge +
    '</div>'
  );
}

function card(p, displayIndex) {
  const points = (p.points || [])
    .map((point) => '<li>' + boldPoint(point) + '</li>')
    .join("");

  const chips = (p.stack || [])
    .filter((s) => s && s !== "TODO")
    .map((s) => '<li class="project-chip">' + escapeHtml(s) + '</li>')
    .join("");

  const period =
    p.period && p.period !== "TODO"
      ? '<span class="project-card__period">' + escapeHtml(p.period) + '</span>'
      : "";

  const featuredLabel = p.featured
    ? '<span class="project-card__featured-label">Featured</span>'
    : "";

  const metaRow =
    '<div class="project-card__meta">' +
    '<span class="project-card__index">P/' + String(displayIndex + 1).padStart(2, "0") + '</span>' +
    featuredLabel +
    period +
    '</div>';

  return (
    '<li class="projects__item" data-projects-item data-reveal>' +
    '<span class="shadow-hard">' +
    '<article class="notch-lg ring-lg project-card">' +
    cover(p, displayIndex) +
    '<div class="project-card__body">' +
    metaRow +
    '<h3 class="project-card__title">' + escapeHtml(p.title) + '</h3>' +
    (p.subtitle && p.subtitle !== "TODO" ? '<p class="project-card__subtitle">' + escapeHtml(p.subtitle) + '</p>' : "") +
    (p.tagline && p.tagline !== "TODO" ? '<p class="project-card__tagline">' + escapeHtml(p.tagline) + '</p>' : "") +
    (p.description && p.description !== "TODO" ? '<p class="project-card__description">' + escapeHtml(p.description) + '</p>' : "") +
    (points ? '<ul class="project-card__points">' + points + '</ul>' : "") +
    (chips ? '<ul class="project-card__stack">' + chips + '</ul>' : "") +
    '<div class="project-card__footer">' + linkRow(p) + '</div>' +
    '</div>' +
    '</article>' +
    '</span>' +
    '</li>'
  );
}

function moreCard() {
  const github = socials.find((s) => s.name === "GitHub") || socials[0];
  if (!github) return "";
  return (
    '<li class="projects__item project--more" data-projects-item data-reveal>' +
    '<span class="shadow-hard">' +
    '<div class="notch-lg ring-lg project-card--more">' +
    '<div class="project-card--more__text">' +
    '<p class="project-card__more-title">>_ More on GitHub</p>' +
    '<p class="project-card__more-text">Other projects and experiments live on my GitHub.</p>' +
    '</div>' +
    button({
      label: github.name,
      href: github.url,
      variant: "outline",
      iconName: "github",
      external: true,
      small: true
    }) +
    '</div>' +
    '</span>' +
    '</li>'
  );
}

function render() {
  const list = projects || [];

  const featured = list.filter((p) => p.featured);
  const rest = list.filter((p) => !p.featured);
  const ordered = [...featured, ...rest];

  const allCards = ordered.map((p, i) => card(p, i)).join("");
  const more = moreCard();

  return (
    '<section id="projects" class="projects on-dark">' +
    '<span class="pixel-cluster pixel-cluster--tr" aria-hidden="true"></span>' +
    '<span class="pixel-cluster pixel-cluster--bl" aria-hidden="true"></span>' +
    '<div class="container">' +
    '<header class="projects__intro">' +
    '<p class="label projects__label" data-projects-fade data-reveal><span class="projects__label-mark">//</span> 03 / Projects</p>' +
    '<h2 class="section-heading" data-projects-fade data-reveal>Projects</h2>' +
    '<p class="projects__lede" data-projects-fade data-reveal>Selected work, built end to end.</p>' +
    '</header>' +
    '<ul class="projects__list">' +
    allCards +
    more +
    '</ul>' +
    '</div>' +
    '</section>'
  );
}

export { render };