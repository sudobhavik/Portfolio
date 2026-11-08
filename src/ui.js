import { icon } from "./icons.js";

/* shadow-hard wrapper class matches the button variant so the
   hard offset shadow reads correctly on light backgrounds too */
const SHADOW_BY_VARIANT = {
  "outline-dark": "shadow-hard shadow-hard--dark"
};

/**
 * Returns an HTML string: hard-shadow wrapper + notched button.
 * @param {object} opts
 * @param {string} opts.label     visible text
 * @param {string} opts.href      link target
 * @param {string} [opts.variant] "primary" | "outline" | "outline-dark"
 * @param {string} [opts.iconName] icon name from icons.js
 * @param {boolean} [opts.external] opens in a new tab when true
 * @param {boolean} [opts.small] use the compact .btn--sm padding
 */
export function button({ label, href, variant = "primary", iconName, external = false, small = false }) {
  const classes = ["btn", variant ? `btn--${variant}` : "", small ? "btn--sm" : ""]
    .filter(Boolean)
    .join(" ");
  const iconMarkup = iconName ? icon(iconName, 18) : "";
  const wrapperClass = SHADOW_BY_VARIANT[variant] || "shadow-hard";
  const linkAttrs = [
    `class="${classes}"`,
    `href="${href}"`,
    external ? 'target="_blank" rel="noopener noreferrer"' : ""
  ]
    .filter(Boolean)
    .join(" ");
  return `<span class="${wrapperClass}"><a ${linkAttrs}><span class="btn__label">${label}</span>${iconMarkup}</a></span>`;
}
