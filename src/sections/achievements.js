import { achievements } from "../content.js";
import { icon } from "../icons.js";

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function tile(name, size, extra = "") {
  return `<span class="achievement-tile ${extra}" aria-hidden="true">${icon(name, size)}</span>`;
}

/* mono metric chip: coral ring, opaque face; hidden when no metric */
function metricChip(metric) {
  if (!metric || !metric.value || metric.value === "TODO") return "";
  const label =
    metric.label && metric.label !== "TODO"
      ? `<span class="achievement-chip__label">${escapeHtml(metric.label)}</span>`
      : "";
  return `
  <span class="achievement-chip">
    <strong class="achievement-chip__value">${escapeHtml(metric.value)}</strong>
    ${label}
  </span>`;
}

const GRAND_CHIP = `<span class="achievement-tag">&gt;_ Grand Finalist</span>`;

/* highlight card (highlight:true) — right column: title, text, tag chip */
function highlightCard(item) {
  const m = item.metric || null;
  return `
  <div class="achievements__highlight-item" data-ach-highlight data-reveal>
    <span class="shadow-hard">
      <article class="notch-lg ring-lg achievement-card achievement-card--feature">
        <div class="achievement-card__stage">
          ${tile(item.icon, 56, "achievement-tile--hero")}
          ${
            m
              ? `<p class="achievement-card__metric-value">
                  <span class="achievement-card__metric-big">${escapeHtml(m.value)}</span>
                  ${
                    m.label && m.label !== "TODO"
                      ? `<span class="achievement-card__metric-label">${escapeHtml(m.label)}</span>`
                      : ""
                  }
                </p>`
              : ""
          }
        </div>
        <div class="achievement-card__story">
          <h3 class="achievement-card__title achievement-card__title--big">${escapeHtml(item.title)}</h3>
          ${item.text ? `<p class="achievement-card__text">${escapeHtml(item.text)}</p>` : ""}
          ${GRAND_CHIP}
        </div>
      </article>
    </span>
  </div>`;
}

/* regular card: A/NN index + metric chip, icon tile, title, text */
function regularCard(item, displayIndex) {
  return `
  <li class="achievement-card-item" data-ach-card data-reveal>
    <span class="shadow-hard">
      <article class="notch-lg ring-lg achievement-card">
        <div class="achievement-card__top">
          <span class="achievement-card__index">A/${String(displayIndex).padStart(2, "0")}</span>
          ${metricChip(item.metric)}
        </div>
        ${tile(item.icon, 28)}
        <h3 class="achievement-card__title">${escapeHtml(item.title)}</h3>
        ${item.text ? `<p class="achievement-card__text">${escapeHtml(item.text)}</p>` : ""}
      </article>
    </span>
  </li>`;
}

function render() {
  const items = achievements || [];
  if (!items.length) return "";

  const highlights = items.filter((item) => item.highlight);
  const regulars = items.filter((item) => !item.highlight);

  /* display order: highlight(s) first, then regulars. A/NN numbers are
     by display order, the highlight being A/01 */
  const ordered = [...highlights, ...regulars];

  const highlightCards = highlights
    .map((item) => highlightCard(item))
    .join("");

  const regularCards = regulars
    .map((item) => regularCard(item, ordered.indexOf(item) + 1))
    .join("");

  return `
  <section id="achievements" class="achievements on-dark">
    <span class="pixel-cluster pixel-cluster--tr" aria-hidden="true"></span>
    <span class="pixel-cluster pixel-cluster--bl" aria-hidden="true"></span>
    <div class="container">
      <header class="achievements__intro">
        <p class="label achievements__label" data-ach-fade data-reveal><span class="achievements__label-mark">//</span> 05 / Achievements</p>
        <h2 class="section-heading" data-ach-fade data-reveal>Achievements</h2>
        <p class="achievements__lede" data-ach-fade data-reveal>Recognition and leadership beyond the code.</p>
      </header>
      ${
        highlightCards
          ? `<div class="achievements__highlight">${highlightCards}</div>`
          : ""
      }
      ${regularCards ? `<ul class="achievements__grid">${regularCards}</ul>` : ""}
    </div>
  </section>`;
}

export { render };
