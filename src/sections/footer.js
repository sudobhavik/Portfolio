import "../styles/footer.css";
import { profile, socials, nav } from "../content.js";
import { icon, SOCIAL_ICONS } from "../icons.js";

const LOGO = "&lt;BJ/&gt;";

function render() {
  const year = new Date().getFullYear();

  const socialLinks = socials
    .filter((social) => social && social.name && social.url)
    .map((social) => {
      const external = !social.url.startsWith("mailto");
      const attrs = external ? 'target="_blank" rel="noopener noreferrer"' : "";
      return (
        `<li><a class="social-link" href="${social.url}"` +
        ` aria-label="${social.name}" ${attrs}>` +
        `${icon(SOCIAL_ICONS[social.name] || "mail")}</a></li>`
      );
    })
    .join("");

  /* compact row of the nav links (wraps on mobile) */
  const navLinks = nav
    .filter((item) => item && item.href && item.label)
    .map(
      (item) =>
        `<li><a class="site-footer__link" href="${item.href}">${item.label}</a></li>`
    )
    .join("");

  return `
  <footer class="site-footer">
    <span class="pixel-cluster pixel-cluster--tr site-footer__cluster" aria-hidden="true"></span>
    <div class="container">
      <div class="site-footer__top">
        <div class="site-footer__brand">
          <span class="site-footer__logo">${LOGO}</span>
          <span class="site-footer__who">${profile.name} — ${profile.title}</span>
        </div>
        <ul class="site-footer__social">${socialLinks}</ul>
        <p class="site-footer__tag">Build · Design · Ship</p>
      </div>
      <ul class="site-footer__nav" aria-label="Footer">${navLinks}</ul>
      <div class="site-footer__bottom">
        <p>&copy; ${year} ${profile.name}</p>
        <a href="#home" class="site-footer__top-link" data-back-to-top>Back to top ${icon("arrow-up-right", 14)}</a>
      </div>
    </div>
  </footer>`;
}

function init() {
  const backLink = document.querySelector("[data-back-to-top]");
  if (!backLink) return;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  /* same smooth scroll the nav uses */
  backLink.addEventListener("click", (e) => {
    e.preventDefault();
    const target = document.querySelector("#home");
    if (!target) return;
    target.scrollIntoView({
      behavior: reduceMotion.matches ? "auto" : "smooth",
      block: "start"
    });
  });
}

export { render, init };
