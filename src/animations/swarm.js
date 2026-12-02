import gsap from "gsap";

/* ============================================================
   swarm.js — hero portrait "swarm rebuild"
   The real <img> samples into ~5000 particles on a <canvas>
   that assembles over the portrait (spring targets + a swirl
   that fades). Pointer scatters, scroll drifts outward, the
   image crossfades in once the swarm settles first.

   Fallbacks (return false -> caller uses the dissolve reveal):
   reduced motion, canvas/getImageData unavailable, or the
   image failing to load. The <img> is never left invisible.
   ============================================================ */

const DPR_CAP = 2;
const SAMPLE = 220; // offscreen sampling resolution (px)
const LUMINANCE_SKIP = 40; // drop darker-than-this pixels
const ALPHA_SKIP = 128; // drop transparent pixels
const DESKTOP_PARTICLES = 5000;
const MOBILE_PARTICLES = 2000;

const SPRING = 0.035; // pull toward the target, per frame
const DAMPING = 0.88; // velocity kept each frame
const SWIRL_TIME = 1.8; // s until the swirl force fully fades
const SWIRL_FORCE = 1.0; // tangential px/frame^2 at full strength
const STAGGER = 0.8; // s — per-particle assembly delay window

const RING_IN = 1.5; // spawn radius range (x portrait radius)
const RING_OUT = 2.5;

const MOUSE_RADIUS = 90; // px, fine pointers only
const MOUSE_FORCE = 120; // repulsion ~ MOUSE_FORCE / distance
const MOUSE_MAX = 10; // px/frame cap

const SCROLL_DRIFT = 40; // max px outward drift while scrolling away
const DOT = 1.6; // particle square size (CSS px)

const SETTLE_DIST_SQ = 0.36; // 0.6px^2 from the target
const SETTLE_SPEED_SQ = 0.0025; // 0.05px/frame
const CROSSFADE = 0.6; // s, img opacity 0 -> 1
const RESIZE_DEBOUNCE = 250; // ms
const LOAD_GUARD = 8000; // ms, fallback if the image never settles

export function initSwarm(container, img, onFallback) {
  try {
    if (!container || !img || img.dataset.swarmBound === "true") return false;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) return false;

    if (!document.createElement("canvas").getContext("2d")) return false;

    /* the swarm owns the portrait reveal from here on: mark the
       img so revealFallback() never early-shows it, and hold it
       inline (survives the .js-anim class removal mid-timeline) */
    img.dataset.swarmBound = "true";
    img.dataset.revealed = "true";
    img.style.opacity = "0";

    const canvas = document.createElement("canvas");
    canvas.className = "hero__swarm";
    canvas.setAttribute("aria-hidden", "true");
    img.insertAdjacentElement("afterend", canvas);
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      canvas.remove();
      return false;
    }

    /* pointer repulsion is a fine-pointer feature only */
    const pointerFine = window.matchMedia("(pointer: fine)").matches;

    /* ---------- state ---------- */
    let W = 0;
    let H = 0;
    let dpr = 1;
    let cx = 0;
    let cy = 0;
    let radius = 1;

    let count = 0;
    let pos = null; // x, y, vx, vy, tx, ty (interleaved, Float32Array)
    let styles = null; // "rgb(r,g,b)" strings
    let delays = null; // per-particle start delay (s)

    let spawnTime = 0; // set when the particles are actually built
    let minAge = 0; // youngest particle's age this frame (s)
    let settledOnce = false;

    let heroDocTop = 0;
    let heroHeight = 1;
    let scrollY = window.scrollY;
    const pointer = { x: -1e5, y: -1e5, active: false };
    let lastActivity = performance.now();

    let rafId = null;
    let running = false;
    let ready = false;
    let visible = true;

    /* ---------- image -> particle targets ---------- */

    function sampleTargets(cap) {
      const off = document.createElement("canvas");
      off.width = SAMPLE;
      off.height = SAMPLE;
      const octx = off.getContext("2d", { willReadFrequently: true });
      octx.drawImage(img, 0, 0, SAMPLE, SAMPLE);

      let data;
      try {
        data = octx.getImageData(0, 0, SAMPLE, SAMPLE).data;
      } catch (error) {
        throw new Error("getImageData blocked"); // tainted canvas etc.
      }

      const xs = [];
      const ys = [];
      const rs = [];
      const gs = [];
      const bs = [];
      for (let i = 0; i < SAMPLE * SAMPLE; i++) {
        const r = data[i * 4];
        const g = data[i * 4 + 1];
        const b = data[i * 4 + 2];
        if (data[i * 4 + 3] < ALPHA_SKIP) continue;
        const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
        if (luminance < LUMINANCE_SKIP) continue;
        xs.push(i % SAMPLE);
        ys.push((i / SAMPLE) | 0);
        rs.push(r);
        gs.push(g);
        bs.push(b);
      }

      count = Math.min(cap, xs.length);
      pos = new Float32Array(count * 6);
      styles = new Array(count);
      delays = new Float32Array(count);

      /* partial Fisher–Yates: uniform random subsample */
      const idx = xs.map((_, i) => i);
      for (let i = 0; i < count; i++) {
        const j = i + ((Math.random() * (idx.length - i)) | 0);
        const tmp = idx[i];
        idx[i] = idx[j];
        idx[j] = tmp;
        const k = idx[i];
        pos[i * 6 + 4] = (xs[k] / SAMPLE) * W; // tx
        pos[i * 6 + 5] = (ys[k] / SAMPLE) * H; // ty
        styles[i] = "rgb(" + rs[k] + "," + gs[k] + "," + bs[k] + ")";
        delays[i] = Math.random() * STAGGER;
      }
    }

    function spawnRing() {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const rr = radius * (RING_IN + Math.random() * (RING_OUT - RING_IN));
        pos[i * 6] = cx + Math.cos(angle) * rr; // x
        pos[i * 6 + 1] = cy + Math.sin(angle) * rr; // y
        pos[i * 6 + 2] = 0; // vx
        pos[i * 6 + 3] = 0; // vy
      }
    }

    /* ---------- sizing ---------- */

    function sizeCanvas() {
      const rect = container.getBoundingClientRect();
      W = Math.max(1, rect.width);
      H = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, DPR_CAP);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx = W / 2;
      cy = H / 2;
      radius = W / 2;
    }

    /* ---------- build / rebuild ---------- */

    function build() {
      sizeCanvas();
      sampleTargets(window.innerWidth < 768 ? MOBILE_PARTICLES : DESKTOP_PARTICLES);
      spawnRing();
      spawnTime = performance.now();
      const heroRect = container.getBoundingClientRect();
      heroDocTop = heroRect.top + window.scrollY;
      heroHeight = Math.max(1, heroRect.height);
    }

    /* resize: keep the composition — remap positions, velocities
       and targets to the new box, then wake the physics */
    function remapToSize(oldW, oldH) {
      const sx = W / oldW;
      const sy = H / oldH;
      for (let i = 0; i < count * 6; i += 6) {
        pos[i] *= sx;
        pos[i + 1] *= sy;
        pos[i + 2] *= sx;
        pos[i + 3] *= sy;
        pos[i + 4] *= sx;
        pos[i + 5] *= sy;
      }
    }

    let resizeTimer = null;
    function onResize() {
      if (!ready) return;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        const oldW = W;
        const oldH = H;
        sizeCanvas();
        remapToSize(oldW, oldH);
        const heroRect = container.getBoundingClientRect();
        heroDocTop = heroRect.top + window.scrollY;
        heroHeight = Math.max(1, heroRect.height);
        wake();
      }, RESIZE_DEBOUNCE);
    }

    /* ---------- interaction ---------- */

    function onMouseMove(event) {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
      lastActivity = performance.now();
      wake();
    }

    function onMouseLeave() {
      pointer.active = false;
    }

    function onScroll() {
      scrollY = window.scrollY;
      lastActivity = performance.now();
      wake();
    }

    /* ---------- simulation ---------- */

    function step(now) {
      const dotInv = 1 / dpr;
      const snap = (v) => Math.round(v * dpr) * dotInv;
      let maxSpeedSq = 0;
      let maxDistSq = 0;
      minAge = Infinity;

      const progress = Math.min(
        Math.max((scrollY - heroDocTop) / (heroHeight * 0.9), 0),
        1
      );
      const drift = SCROLL_DRIFT * progress;

      for (let i = 0; i < count; i++) {
        const o = i * 6;
        const delay = delays[i];
        const age = (now - spawnTime) / 1000 - delay;
        if (age < minAge) minAge = age;
        if (age < 0) continue; // still waiting on its stagger

        /* plain pull direction (drives the swirl) */
        const ddx = pos[o + 4] - pos[o];
        const ddy = pos[o + 5] - pos[o + 1];

        /* effective target: shifted outward from the center by the
           scroll drift (returns when scrolling back) */
        const effTx =
          pos[o + 4] +
          Math.max(-1, Math.min(1, (pos[o + 4] - cx) / radius)) * drift;
        const effTy =
          pos[o + 5] +
          Math.max(-1, Math.min(1, (pos[o + 5] - cy) / radius)) * drift;

        /* spring toward the effective target */
        pos[o + 2] += (effTx - pos[o]) * SPRING;
        pos[o + 3] += (effTy - pos[o + 1]) * SPRING;

        /* swirl: perpendicular to the pull direction, fades out */
        const swirl = age < SWIRL_TIME ? 1 - age / SWIRL_TIME : 0;
        if (swirl > 0) {
          const dist = Math.hypot(ddx, ddy) || 1;
          pos[o + 2] += (-ddy / dist) * SWIRL_FORCE * swirl;
          pos[o + 3] += (ddx / dist) * SWIRL_FORCE * swirl;
        }

        /* fine-pointer repulsion inside MOUSE_RADIUS */
        if (pointerFine && pointer.active) {
          const mdx = pos[o] - pointer.x;
          const mdy = pos[o + 1] - pointer.y;
          const md = Math.hypot(mdx, mdy);
          if (md < MOUSE_RADIUS && md > 0.001) {
            const force = Math.min(MOUSE_MAX, MOUSE_FORCE / md);
            pos[o + 2] += (mdx / md) * force;
            pos[o + 3] += (mdy / md) * force;
          }
        }

        pos[o + 2] *= DAMPING;
        pos[o + 3] *= DAMPING;
        pos[o] += pos[o + 2];
        pos[o + 1] += pos[o + 3];

        const speedSq = pos[o + 2] * pos[o + 2] + pos[o + 3] * pos[o + 3];
        const rdx = effTx - pos[o];
        const rdy = effTy - pos[o + 1];
        const distSq = rdx * rdx + rdy * rdy;
        if (speedSq > maxSpeedSq) maxSpeedSq = speedSq;
        if (distSq > maxDistSq) maxDistSq = distSq;
      }

      /* first full settle: crossfade the real photo in */
      if (!settledOnce && minAge > 0.5 && maxDistSq < SETTLE_DIST_SQ && maxSpeedSq < SETTLE_SPEED_SQ) {
        settledOnce = true;
        gsap.to(img, {
          opacity: 1,
          duration: CROSSFADE,
          ease: "power1.out",
          overwrite: "auto"
        });
      }

      draw(snap);
      return maxSpeedSq > SETTLE_SPEED_SQ || maxDistSq > SETTLE_DIST_SQ;
    }

    function draw(snap) {
      ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < count; i++) {
        const o = i * 6;
        ctx.fillStyle = styles[i];
        ctx.fillRect(snap(pos[o]), snap(pos[o + 1]), DOT, DOT);
      }
    }

    /* ---------- single rAF loop ---------- */

    function frame(now) {
      rafId = null;
      const moving = step(now);
      if (!settledOnce || moving || now - lastActivity < 250) {
        rafId = requestAnimationFrame(frame);
      } else {
        running = false;
      }
    }

    function wake() {
      if (!ready || !visible || running) return;
      running = true;
      rafId = requestAnimationFrame(frame);
    }

    function pauseLoop() {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = null;
      running = false;
    }

    /* ---------- visibility ---------- */

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) wake();
        else pauseLoop();
      },
      { threshold: 0 }
    );

    /* ---------- lifecycle ---------- */

    function start() {
      if (pointerFine) {
        canvas.addEventListener("mousemove", onMouseMove);
        canvas.addEventListener("mouseleave", onMouseLeave);
      }
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onResize);
      observer.observe(container);
      wake();
    }

    function teardown() {
      pauseLoop();
      if (pointerFine) {
        canvas.removeEventListener("mousemove", onMouseMove);
        canvas.removeEventListener("mouseleave", onMouseLeave);
      }
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      observer.disconnect();
    }

    /* image gate: never leave the real photo invisible */
    let settled = false;
    function onReady() {
      if (settled) return;
      settled = true;
      clearTimeout(loadGuard);
      try {
        build();
        ready = true;
        start();
      } catch (error) {
        fail();
      }
    }
    function fail() {
      teardown();
      if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
      if (typeof onFallback === "function") onFallback();
    }

    const loadGuard = setTimeout(() => {
      if (!settled) {
        settled = true; // a late load must not start the swarm
        fail();
      }
    }, LOAD_GUARD);

    if (img.complete && img.naturalWidth > 0) {
      onReady();
    } else {
      img.addEventListener("load", onReady, { once: true });
      img.addEventListener("error", () => {
        if (settled) return;
        settled = true;
        clearTimeout(loadGuard);
        fail();
      }, { once: true });
    }

    return true;
  } catch (error) {
    if (typeof onFallback === "function") onFallback();
    return false;
  }
}