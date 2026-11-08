# AGENTS.md — Portfolio Project Rules

Bhavik Jain's personal portfolio. Read and follow these rules for every task in this repo.

## Stack

- Vite + vanilla HTML/CSS/JS. **No React, no Tailwind, no TypeScript, no jQuery, no CDN scripts.**
- npm dependencies: `gsap`, `lenis`, `@fontsource/pixelify-sans`, `@fontsource/outfit`, `@fontsource/jetbrains-mono`, `simple-icons`.
- Static build via Vite, output dir: `dist` (deployed on Vercel).

## File structure

```
index.html
public/          profile.png, favicon.svg
src/main.js      composes sections only
src/content.js   SINGLE SOURCE OF TRUTH for all content
src/skill-logos.js  skill name -> inline simple-icons SVG
src/styles/      tokens.css, base.css, utilities.css
src/sections/    one file per section, each exports a render function
src/animations/  GSAP/Lenis setup and animation modules
```

- Each section lives in its own file in `src/sections/` and exports a render function that returns a DOM node or HTML string. `src/main.js` only composes them — never put section markup in `main.js`.
- `src/content.js` is the single source of truth. **Every** section renders from it. Adding content means editing only `content.js`.
- Adding a project = adding one object to `projects` in content.js; the layout must adapt to 0 to 8 projects.
- `src/skill-logos.js` maps skill names to inline simple-icons SVGs; unknown skills render without a logo.

## Content rules

- **Never hardcode copy in section files.** All text, links, stats, tags come from `src/content.js`.
- **Never invent facts, metrics, dates, or links.** Only use the data provided by the user.
- A value of `"TODO"` means the data is not ready: **hide that element gracefully** instead of rendering the word "TODO".
- Do **not** include the phone number anywhere on the site.
- Images lazy-loaded except the hero; no external requests beyond the Drive resume link and the `api.web3forms.com` contact form submission (only when `contact.web3formsKey` is set).

## Design tokens

- Use only CSS variables from `src/styles/tokens.css`. **No hardcoded hex/px values in section styles.**
- Palette: navy (`--navy`, `--navy-2`), cream (`--cream`), coral (`--coral`) — nothing else. Muted grays: `--muted-dark` (on navy), `--muted-light` (on cream).
- Fonts: `--font-pixel` for headings only; `--font-body` for body text; `--font-mono` for small labels (e.g. `// 02`, `>_ Selected Work`).

## Visual language

- Navy / cream / coral only.
- Blinking coral underscore (`_`) after every section heading.
- Elements inside `.shadow-hard` wrappers must have opaque backgrounds, or the drop-shadow will duplicate their text.
- Notched or stepped pixel corners on cards/buttons/buttons via `clip-path` — **no `border-radius` on cards or buttons**.
- Hard offset shadows (no blur) built on the `--px: 4px` base unit.
- Stepped pixel edges where navy and cream sections meet.
- Maximum container width: 1200px (`--container-max`).

## Animation

- GSAP + ScrollTrigger for scroll animations; Lenis for smooth scrolling.
- Animate only `transform` and `opacity` — never layout properties (width, height, top, margin).
- `html { scroll-behavior: auto }` — Lenis owns smooth scrolling.
- **Always respect `prefers-reduced-motion`**: disable/skip all motion animation when it matches.
- Every element hidden initially under `.js-anim` must carry `data-reveal` and be targeted by a tween; run `revealFallback` as a safety net.

## Accessibility

- Semantic HTML; exactly **one `h1`** (the name in the hero); logical heading order.
- Visible focus states; keyboard-reachable nav; `alt` text on all images; sufficient contrast (cream on navy, navy on cream; coral used for accents/labels, not long body text).

## Workflow

- After each task run `npm run build` and fix any errors before finishing. Verify `npm run dev` shows no console errors.
- Do not start sections beyond the step the user asked for.
