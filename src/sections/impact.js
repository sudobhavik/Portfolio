import "../styles/impact.css";
import { stats } from "../content.js";

const numberText = (stat) => `${stat.prefix || ""}${stat.value}${stat.suffix || ""}`;

function render() {
  const cards = stats
    .map(
      (stat) => `
      <li>
        <span class="shadow-hard">
          <div class="notch-lg impact-card">
            <p class="impact-card__number" data-count="${stat.value}" data-prefix="${stat.prefix || ""}" data-suffix="${stat.suffix || ""}" aria-label="${numberText(stat)}"><span data-count-text aria-hidden="true">${numberText(stat)}</span></p>
            <p class="impact-card__label">${stat.label}</p>
            <p class="impact-card__note">${stat.note}</p>
          </div>
        </span>
      </li>`
    )
    .join("");

  return `
  <section id="impact" class="impact on-light edge-both" aria-label="Highlights">
    <div class="container impact__inner">
      <span class="pixel-cluster pixel-cluster--tr" aria-hidden="true"></span>
      <span class="label impact__label">// Highlights</span>
      <ul class="impact__grid">${cards}</ul>
    </div>
  </section>`;
}

export { render };
