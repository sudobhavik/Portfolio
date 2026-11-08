import { skills } from "../content.js";
import { icon } from "../icons.js";
import { logoFor, SKILL_HIGHLIGHTS } from "../skill-logos.js";

/* Entity-safe escaping: entity strings are assembled from char codes so
   tooling can never collapse them into their literal characters. */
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

function logoSvg(name) {
  const logo = logoFor(name);
  if (!logo) return "";
  return `<svg class="logo" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${logo.path}"/></svg>`;
}

function row(group, index) {
  /* items that are missing or TODO are hidden */
  const items = (group.items || []).filter((item) => item && item !== "TODO");
  if (!items.length) return "";

  const chips = items
    .map((item) => {
      const logo = logoSvg(item);
      return `<li class="skills-chip skills__chip" data-reveal>${logo}<span class="skills-chip__label">${escapeHtml(item)}</span></li>`;
    })
    .join("");

  const count = items.length === 1 ? "1 tool" : `${items.length} tools`;

  return `
  <li class="skills__row" data-skills-row data-reveal>
    <div class="skills__row-label">
      <span class="skills__row-index" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
      <div class="skills__row-detail">
        <span class="skills__row-icon" aria-hidden="true">${icon(group.icon, 24)}</span>
        <h3 class="skills__row-title">${escapeHtml(group.group)}</h3>
        <span class="skills__row-count">${count}</span>
      </div>
    </div>
    <ul class="skills__row-tools" aria-label="${escapeHtml(group.group)} tools">
      ${chips}
    </ul>
  </li>`;
}

function logoWall() {
  const tiles = SKILL_HIGHLIGHTS.map((name) => {
    const logo = logoFor(name);
    if (!logo) return "";
    const safe = escapeHtml(name);
    return `
      <li class="skills-logo-tile" data-reveal>
        <span class="shadow-hard shadow-hard--dark">
          <div class="notch-lg ring-lg skills-logo-tile__inner skills__tile" title="${safe}">
            ${logoSvg(name)}
            <span class="sr-only">${safe}</span>
          </div>
        </span>
      </li>`;
  }).join("");

  if (!tiles.trim()) return "";

  return `
  <ul class="skills__logo-wall" aria-hidden="true" data-skills-wall>
    ${tiles}
  </ul>`;
}

function render() {
  const groups = (skills || []).filter((group) => group && group.group);

  const rows = groups.map(row).join("");

  return `
  <section id="skills" class="skills on-light edge-both">
    <span class="skills__texture" aria-hidden="true"></span>
    <span class="pixel-cluster pixel-cluster--tl" aria-hidden="true"></span>
    <span class="pixel-cluster pixel-cluster--br" aria-hidden="true"></span>
    <div class="container">
      <header class="skills__intro">
        <p class="label skills__label" data-skills-fade data-reveal><span class="skills__label-mark">//</span> 04 / Skills</p>
        <h2 class="section-heading" data-skills-fade data-reveal>Skills</h2>
        <p class="skills__lede" data-skills-fade data-reveal>The tools I build and ship with.</p>
      </header>
      ${logoWall()}
      ${
        rows
          ? `<div class="skills__panel-wrap">
              <span class="shadow-hard">
                <div class="notch-lg ring-lg skills__panel" data-reveal>
                  <ul class="skills__rows">${rows}</ul>
                </div>
              </span>
            </div>`
          : ""
      }
    </div>
  </section>`;
}

export { render };