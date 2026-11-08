import "../styles/nav.css";
import { nav } from "../content.js";
import { icon } from "../icons.js";

const LOGO = "&lt;BJ/&gt;";

function linkList(className) {
  return nav
    .map(
      (item) =>
        `<li><a class="${className}" href="${item.href}" data-nav-link>${item.label}</a></li>`
    )
    .join("");
}

function render() {
  return `
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="container site-header__inner">
      <a href="#home" class="site-header__logo">${LOGO}</a>
      <nav class="site-header__nav" aria-label="Primary">
        <ul class="site-header__links">${linkList("site-header__link")}</ul>
      </nav>
      <div class="site-header__actions">
        <button type="button" class="site-header__menu-btn" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu">
          ${icon("menu", 22)}
        </button>
      </div>
    </div>
    <nav class="menu-overlay site-header__overlay" id="mobile-menu" aria-label="Mobile menu">
      <button type="button" class="menu-overlay__close" aria-label="Close menu">${icon("close", 22)}</button>
      <ul class="menu-overlay__links">${linkList("menu-overlay__link")}</ul>
    </nav>
  </header>`;
}

function init() {
  const header = document.querySelector(".site-header");
  if (!header) return;

  const menuBtn = header.querySelector(".site-header__menu-btn");
  const overlay = header.querySelector(".menu-overlay");
  const closeBtn = header.querySelector(".menu-overlay__close");
  const links = [...document.querySelectorAll("[data-nav-link]")];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- scrolled state ---------- */
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- smooth anchor scrolling (Lenis replaces this in Step 10) ---------- */
  const smoothScrollTo = (selector) => {
    const target = document.querySelector(selector);
    if (!target) return;
    target.scrollIntoView({
      behavior: reduceMotion.matches ? "auto" : "smooth",
      block: "start"
    });
  };

  header.addEventListener("click", (e) => {
    const anchor = e.target.closest('a[href^="#"]');
    if (!anchor) return;
    e.preventDefault();
    smoothScrollTo(anchor.getAttribute("href"));
    if (overlay.classList.contains("is-open")) closeMenu();
  });

  /* ---------- active section tracking ---------- */
  const setActive = (id) => {
    links.forEach((link) => {
      const match = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("is-active", match);
      if (match) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  };

  /* track by scroll position: whichever top-level section's box spans
     the viewport middle wins. IntersectionObserver over `main [id]`
     made the last tall section (Experience) bleed into its neighbours
     and never hand off, so it always looked "About"-stuck. Only
     `main > section[id]` are candidates — inner landmarks like the
     per-entry #exp-0 anchors must not pollute the list. */
  const sections = [...document.querySelectorAll("main > section[id]")];
  let currentId = "home";

  const onActiveScroll = () => {
    const mid = window.innerHeight / 2;
    let last = null;
    sections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= mid && rect.bottom >= mid) last = section.id;
    });
    if (last) currentId = last;
    setActive(currentId);
  };

  onActiveScroll();
  window.addEventListener("scroll", onActiveScroll, { passive: true });
  window.addEventListener("resize", onActiveScroll, { passive: true });

  /* ---------- mobile menu ---------- */
  const openMenu = () => {
    overlay.classList.add("is-open");
    menuBtn.setAttribute("aria-expanded", "true");
    document.body.classList.add("menu-open");
  };

  const closeMenu = (restoreFocus = true) => {
    overlay.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
    if (restoreFocus) menuBtn.focus();
  };

  menuBtn.addEventListener("click", openMenu);
  closeBtn.addEventListener("click", () => closeMenu());

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && overlay.classList.contains("is-open")) closeMenu();
  });
}

export { render, init };
