import { experience } from "../content.js";

const PRESENT = "Present";

/* HTML-escape FIRST, then convert **...** pairs to <strong> so
   raw markup in content.js can never be injected */
function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function boldPoint(text) {
  const escaped = escapeHtml(String(text));
  return escaped.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
}

function dateLine(entry) {
  if (entry.current) return "Present";
  return entry.end; /* end exists when current is false */
}

function render() {
  const entries = (experience || [])
    .map((entry, index) => {
      const showDates =
        entry.start && entry.start !== "TODO" && dateLine(entry) && dateLine(entry) !== "TODO";

      const productBlock =
        entry.product && entry.product !== "TODO"
          ? ` <span class="experience-card__company-sep" aria-hidden="true">·</span> <span class="experience-card__product">${entry.product}</span>`
          : "";

      const chips = [];
      if (entry.type) chips.push(`<span class="experience-chip experience-chip--type">${entry.type}</span>`);
      if (entry.current) chips.push(`<span class="experience-chip experience-chip--current">Current</span>`);
      const chipsBlock = chips.length ? `<div class="experience-card__chips">${chips.join("")}</div>` : "";

      const points = (entry.points || [])
        .map((p) => `<li>${boldPoint(p)}</li>`)
        .join("");

      const tags = (entry.tags || [])
        .filter((tag) => tag && tag !== "TODO")
        .map((tag) => `<li class="experience-chip experience-chip--tag">${tag}</li>`)
        .join("");

      return `
      <li class="experience__entry">
        <span class="experience__node ${index === 0 ? "experience__node--first" : ""}" data-xp-node data-reveal aria-hidden="true"></span>
        <span class="shadow-hard shadow-hard--dark">
          <article class="notch-lg ring-lg experience-card" id="exp-${index}" data-xp-card data-reveal data-xp-index="${index}">
            <header class="experience-card__top">
              <h3 class="experience-card__role">${entry.role}</h3>
              ${chipsBlock}
            </header>
            <p class="experience-card__company">
              <span class="experience-card__company-name">${entry.company}</span>${productBlock}
            </p>
            <p class="experience-card__meta">${entry.location}</p>
            ${
              showDates
                ? `<p class="experience-card__meta">${entry.start} – ${dateLine(entry)}</p>`
                : ""
            }
            <ul class="experience-card__points">${points}</ul>
            ${tags ? `<ul class="experience-card__tags">${tags}</ul>` : ""}
          </article>
        </span>
      </li>`;
    })
    .join("");

  /* left-column quick nav: one row per entry (deduped by id) */
  const indexRows = (experience || [])
    .map((entry, index) => {
      const showDates =
        entry.start && entry.start !== "TODO" && dateLine(entry) && dateLine(entry) !== "TODO";
      const dates = showDates ? `${entry.start} – ${dateLine(entry)}` : "";
      return `
      <li>
        <a href="#exp-${index}" class="experience__index-row ${index === 0 ? "is-active" : ""}" data-xp-row="${index}">
          <span class="experience__index-marker" aria-hidden="true"></span>
          <span class="experience__index-text">
            <span class="experience__index-company">${escapeHtml(entry.company)}</span>
            ${dates ? `<span class="experience__index-dates">${escapeHtml(dates)}</span>` : ""}
          </span>
        </a>
      </li>`;
    })
    .join("");

  /* union of every entry's tags, in order, no duplicates */
  const stackTags = [];
  for (const entry of experience || []) {
    for (const tag of entry.tags || []) {
      if (tag && tag !== "TODO" && !stackTags.includes(tag)) stackTags.push(tag);
    }
  }
  const stackBlock = stackTags.length
    ? `<div class="experience__panel experience__panel--stack" data-xp-fade data-reveal>
        <p class="experience__panel-title">&gt;_ Stack</p>
        <ul class="experience__stack">
          ${stackTags.map((tag) => `<li class="experience-chip experience-chip--tag">${tag}</li>`).join("")}
        </ul>
      </div>`
    : "";

  return `
  <section id="experience" class="experience on-light edge-both">
    <div class="container">
      <div class="experience__grid">
        <div class="experience__intro">
          <p class="label experience__label" data-xp-fade data-reveal><span class="experience__label-mark">//</span> 02 / Experience</p>
          <h2 class="section-heading" data-xp-fade data-reveal>Experience</h2>
          <p class="experience__lede" data-xp-fade data-reveal>Where I've built and taught.</p>
          <div class="experience__panels" data-xp-fade data-reveal>
            <nav class="experience__panel experience__panel--index" aria-label="Experience roles">
              <p class="experience__panel-title">&gt;_ Roles</p>
              <ul class="experience__index">${indexRows}</ul>
            </nav>
            ${stackBlock}
          </div>
        </div>
        <div class="experience__timeline">
          <span class="experience__line" data-xp-line data-reveal aria-hidden="true"></span>
          <ul class="experience__entries">${entries}</ul>
        </div>
      </div>
    </div>
  </section>`;
}

function init() {
  const section = document.querySelector("#experience");
  if (!section) return;

  const rows = [...section.querySelectorAll("[data-xp-row]")];
  const cards = [...section.querySelectorAll("[data-xp-card]")];
  if (!rows.length || !cards.length) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* smooth-scroll index links to their cards (scroll-margin-top handles offset) */
  rows.forEach((row) => {
    row.addEventListener("click", (event) => {
      const hash = row.getAttribute("href");
      const target = hash && document.querySelector(hash);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
      if (history && history.replaceState) history.replaceState(null, "", hash);
    });
  });

  /* highlight the row of the card nearest the viewport middle */
  const setActive = (index) => {
    rows.forEach((row) => row.classList.toggle("is-active", row.dataset.xpRow === String(index)));
  };

  const observer = new IntersectionObserver(
    (visible) => {
      visible.forEach((change) => {
        if (change.isIntersecting) setActive(change.target.dataset.xpIndex);
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  cards.forEach((card) => observer.observe(card));
}

export { render, init };
