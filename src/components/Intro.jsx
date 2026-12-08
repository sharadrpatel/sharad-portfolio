import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { INTRO, REPLAY_EVENT, markIntroSeen } from "../lib/intro.js";
import { holdScroll, releaseScroll, jumpTo } from "../lib/scrolling.js";
import { navigate } from "../lib/router.jsx";
import { createHelix } from "../lib/helix.js";
import { PROFILE } from "../data/profile.js";

// The opening screen: a DNA double helix drawn in text characters, turning
// slowly on a dark field while a pulse of light travels along it. It waits
// for the visitor, and leans a little toward the mouse while it does; where
// the mouse rests on it, the strands melt apart and the twist relaxes.
// "Enter" unzips the helix from the middle outward, the way a replication
// fork opens, with the fork glowing as it runs; clicking the molecule itself
// starts the fork where you clicked, and scrolling or swiping up opens it
// too. On phones that allow it, tilting the phone leans the molecule the way
// the mouse does. A fine rule traces the seam behind
// it, and then the two halves of the dark field part along that seam, each
// carrying its own strand away, and the site comes up in between.
//
// It follows the site's theme: dark ink on paper in light mode, bone on
// near-black in dark mode (the colours are CSS custom properties on .gate).
//
// Homepage only, once per session, never under reduced motion (see
// lib/intro.js); the footer's replay mark plays it again. Enter opens, Esc
// skips. While it is up, the page behind it
// is inert, so keyboard and screen reader users meet only the button.

const OPEN_MS = 1600;
// After Enter, the molecule eases almost to a stop for a beat before the fork
// starts, so the opening reads as deliberate rather than a spin-up.
const SETTLE_MS = 240;
const SETTLE_SPEED = 0.12;
// The canvas can't read CSS variables directly, so take them from the gate
const readColors = (el) => {
  const cs = getComputedStyle(el);
  return {
    ink: cs.getPropertyValue("--g-ink").trim() || "rgb(214, 211, 203)",
    accent: cs.getPropertyValue("--g-accent").trim() || "rgb(169, 177, 255)",
  };
};

const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp01 = (x) => Math.max(0, Math.min(1, x));

// Timeline, as shares of OPEN_MS: the fork runs over the first half; the
// halves start to part a little before it reaches the edges.
const ZIP_END = 0.5;
const PART_START = 0.36;
// The page's own entrance starts a little after, so the name is still rising
// as the top half uncovers it.
const RELEASE = 0.5;

// How far the molecule leans toward the cursor: yaw and spin in radians,
// shift in px. The lean eases in and out rather than following exactly.
const LEAN = { yaw: 0.14, spin: 0.35, x: 14, y: 10, rate: 2.5 };

function Helix({ opening, start, onDone, onPick }) {
  const field = useRef(null);
  const canvasA = useRef(null);
  const canvasB = useRef(null);
  const openedAt = useRef(0);
  const openingRef = useRef(opening);
  openingRef.current = opening;

  useEffect(() => {
    const el = field.current;
    const [halfA, halfB] = el.querySelectorAll(".helix__half");
    const [seamA, seamB] = el.querySelectorAll(".helix__seam");
    // The helix is drawn once, into the first half's canvas; the second
    // half shows a copy of the same frame, offset so the two line up.
    const helix = createHelix(canvasA.current, readColors(el));
    // If the theme changes while the gate is up (say, the system setting
    // flips), follow it
    const themeWatch = new MutationObserver(() => helix.setColors(readColors(el)));
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const copy = canvasB.current.getContext("2d");
    const html = document.documentElement;
    let split = 0;
    let span = 0;
    let origin = 0; // where along the axis the fork starts (units of R)
    let originPx = 0; // ...and where that is on screen, px along the axis
    // The cursor, -1..1 across the screen, and the lean that follows it
    const aim = { x: 0, y: 0 };
    const look = { yaw: 0, spin: 0, x: 0, y: 0 };
    // The pointer itself, for the melt bubble, and the bubble following it
    const pointer = { x: 0, y: 0, in: false };
    const melt = { u: 0, amount: 0 };
    const onMove = (e) => {
      if (e.pointerType === "touch") return;
      aim.x = (e.clientX / window.innerWidth) * 2 - 1;
      aim.y = (e.clientY / window.innerHeight) * 2 - 1;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.in = true;
    };
    const onLeave = (e) => {
      if (!e.relatedTarget) pointer.in = false;
    };
    window.addEventListener("pointermove", onMove);
    document.addEventListener("pointerout", onLeave);
    // Phones: tilting leans the molecule as the mouse does. (iOS asks for
    // permission first, which needs a tap, and a tap here opens the site,
    // so there this stays off.)
    const clamp1 = (x) => Math.max(-1, Math.min(1, x));
    const onTilt = (e) => {
      if (e.gamma == null || e.beta == null) return;
      aim.x = clamp1(e.gamma / 25);
      aim.y = clamp1((e.beta - 45) / 25);
    };
    const tilt =
      typeof DeviceOrientationEvent !== "undefined" &&
      typeof DeviceOrientationEvent.requestPermission !== "function";
    if (tilt) window.addEventListener("deviceorientation", onTilt);

    const layout = () => {
      helix.resize();
      const a = canvasA.current;
      canvasB.current.width = a.width;
      canvasB.current.height = a.height;
      const W = window.innerWidth;
      const H = window.innerHeight;
      // A whole-pixel seam, so the halves meet without a hairline
      split = Math.round((helix.vertical ? W : H) / 2);
      span = helix.vertical ? H : W;
      el.classList.toggle("is-vertical", helix.vertical);
      el.style.setProperty("--split", `${split}px`);
      el.style.setProperty("--w", `${W}px`);
      el.style.setProperty("--h", `${H}px`);
    };
    layout();

    let frame;
    let finished = false;
    let released = false;
    let clock = 0;
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(64, now - last) / 1000;
      last = now;
      let zip = 0;
      let speed = 1;
      // Lean toward the cursor: the end nearest it comes forward, the
      // molecule turns a little about its axis, and it drifts a few px.
      const along = helix.vertical ? aim.y : aim.x;
      const across = helix.vertical ? aim.x : aim.y;
      const k = Math.min(1, dt * LEAN.rate);
      look.yaw += (-along * LEAN.yaw - look.yaw) * k;
      look.spin += (across * LEAN.spin - look.spin) * k;
      look.x += (aim.x * LEAN.x - look.x) * k;
      look.y += (aim.y * LEAN.y - look.y) * k;
      // Melt where the pointer rests on the molecule: find its place along
      // the axis and how far it is from the axis, in the molecule's own
      // (leaned) frame. The bubble opens and closes over a fraction of a
      // second and slides after the pointer.
      let target = 0;
      let at = melt.u;
      if (pointer.in && !openingRef.current) {
        const r = helix.radius;
        const x = pointer.x - look.x;
        const y = pointer.y - look.y;
        const mid = helix.axisPx(0);
        const along = (helix.vertical ? y : x) - mid;
        const off = helix.vertical ? x - window.innerWidth / 2 : y - window.innerHeight / 2;
        at = along / r;
        if (Math.abs(off) < r * 1.9 && Math.abs(at) < helix.half) target = 1;
      }
      if (melt.amount < 0.02 && target) melt.u = at; // open where it lands
      melt.u += (at - melt.u) * Math.min(1, dt * 7);
      melt.amount += (target - melt.amount) * Math.min(1, dt * (target ? 5 : 3));
      if (openingRef.current) {
        if (!openedAt.current) {
          openedAt.current = now;
          const p = start.current;
          origin = p ? helix.axisAt(p.x - look.x, p.y - look.y) : 0;
          originPx = helix.axisPx(origin) + (helix.vertical ? look.y : look.x);
        }
        const since = now - openedAt.current;
        const u = clamp01((since - SETTLE_MS) / OPEN_MS);
        // Slow to a near stop over the settle, then turn gently as it opens
        const calm = easeInOut(clamp01(since / SETTLE_MS));
        speed = 1 - (1 - SETTLE_SPEED) * calm + u * 0.25;
        zip = easeInOut(clamp01(u / ZIP_END));
        const part = easeInOut(clamp01((u - PART_START) / (1 - PART_START)));
        // The seam is ruled behind the fork, as far as it has run each
        // way; each half keeps its edge as they part, fading as they go
        const d = helix.forkPx(zip, origin);
        const near = Math.max(0, originPx - d).toFixed(1);
        const far = Math.max(0, span - originPx - d).toFixed(1);
        const clip = helix.vertical ? `inset(${near}px 0 ${far}px 0)` : `inset(0 ${far}px 0 ${near}px)`;
        const line = clamp01(zip * 4) * (1 - clamp01(part * 1.6));
        const away = helix.vertical ? "X" : "Y";
        const sizeB = (helix.vertical ? window.innerWidth : window.innerHeight) - split;
        const moveA = `translate${away}(${(-part * split).toFixed(1)}px)`;
        const moveB = `translate${away}(${(part * sizeB).toFixed(1)}px)`;
        halfA.style.transform = moveA;
        halfB.style.transform = moveB;
        seamA.style.transform = moveA;
        seamB.style.transform = moveB;
        seamA.style.clipPath = clip;
        seamB.style.clipPath = clip;
        el.style.setProperty("--line", line.toFixed(3));
        el.style.setProperty("--parting", clamp01(part * 4).toFixed(3));
        // The page's own entrance (the name rising, the rest fading in)
        // plays in the opening as the halves part
        if (!released && u >= RELEASE) {
          released = true;
          html.classList.remove("is-loading");
        }
        if (u >= 1 && !finished) {
          finished = true;
          onDone();
          return;
        }
      }
      clock += dt * speed;
      // The pulse sweeps back and forth, easing at each end
      const pulse = helix.half * 0.9 * Math.sin(clock * 0.42);
      helix.draw(clock, pulse, zip, look, origin, melt);
      copy.clearRect(0, 0, canvasB.current.width, canvasB.current.height);
      copy.drawImage(canvasA.current, 0, 0);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    let timer;
    const onResize = () => {
      clearTimeout(timer);
      timer = setTimeout(layout, 120);
    };
    window.addEventListener("resize", onResize);
    // The molecule is held back until its typeface is in, so the first frame
    // isn't drawn in a stand-in font that then jumps. (A slow font gives up
    // after a moment and the stand-in is used.)
    let ready = false;
    const show = () => {
      if (ready) return;
      ready = true;
      layout();
      el.classList.add("is-ready");
    };
    const fontWait = setTimeout(show, 1500);
    (document.fonts ? document.fonts.load('400 11px "DM Mono"', "@") : Promise.resolve()).then(show, show);
    // Once every font is in, measure again so the grid matches
    document.fonts?.ready.then(layout);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      clearTimeout(fontWait);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onLeave);
      if (tilt) window.removeEventListener("deviceorientation", onTilt);
      themeWatch.disconnect();
    };
  }, []);

  // Clicking the molecule opens from that point. (The Enter button is the
  // control for keyboards and screen readers; this is a pointer extra.)
  return (
    <div className="helix" ref={field} onClick={(e) => onPick({ x: e.clientX, y: e.clientY })}>
      <div className="helix__half helix__half--a">
        <canvas ref={canvasA} className="helix__canvas" />
      </div>
      <div className="helix__half helix__half--b">
        <canvas ref={canvasB} className="helix__canvas" />
      </div>
      <span className="helix__seam helix__seam--a" />
      <span className="helix__seam helix__seam--b" />
    </div>
  );
}

function landName(gate) {
  const hero = document.querySelector(".hero__name");
  const from = gate?.querySelector(".gate__name");
  if (!hero || !from || !hero.getClientRects().length) return undefined;
  const box = hero.getBoundingClientRect();
  // The words themselves (the heading's box runs the full measure)
  const lines = [...hero.querySelectorAll(".hero__name-line")].map((l) => l.getBoundingClientRect());
  if (!lines.length) return undefined;
  const text = {
    left: Math.min(...lines.map((r) => r.left)),
    right: Math.max(...lines.map((r) => r.right)),
    top: Math.min(...lines.map((r) => r.top)),
    bottom: Math.max(...lines.map((r) => r.bottom)),
  };
  const cx = (text.left + text.right) / 2;
  const cy = (text.top + text.bottom) / 2;
  const cap = from.getBoundingClientRect();
  // Start at the caption's size: its line height against the heading's
  const s = (cap.height * 0.9) / (text.bottom - text.top);
  const tx = cap.left + cap.width / 2 - cx;
  const ty = cap.top + cap.height / 2 - cy;

  const copy = hero.cloneNode(true);
  copy.removeAttribute("id");
  copy.setAttribute("aria-hidden", "true");
  copy.querySelectorAll(".mask-in").forEach((el) => el.classList.remove("mask-in"));
  copy.classList.add("gate__flight");
  Object.assign(copy.style, {
    left: `${box.left}px`,
    top: `${box.top}px`,
    width: `${box.width}px`,
    color: getComputedStyle(hero).color,
    transformOrigin: `${cx - box.left}px ${cy - box.top}px`,
  });
  gate.appendChild(copy);

  // The real heading waits under the copy, and skips its own entrance
  hero.classList.add("is-landed");
  hero.style.visibility = "hidden";

  const total = SETTLE_MS + OPEN_MS - 40;
  const small = `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) scale(${s.toFixed(4)})`;
  const flight = copy.animate(
    [
      { transform: small, opacity: 0 },
      { transform: small, opacity: 1, offset: 0.12 },
      // rising with the halves as they part
      { transform: small, opacity: 1, offset: (SETTLE_MS + PART_START * OPEN_MS) / total, easing: "cubic-bezier(0.65, 0, 0.25, 1)" },
      { transform: "none", opacity: 1 },
    ],
    { duration: total, fill: "both" }
  );
  return () => {
    flight.cancel();
    copy.remove();
    hero.style.visibility = "";
  };
}

export default function Intro() {
  const [phase, setPhase] = useState(INTRO ? "idle" : "done");
  const dialog = useRef(null);
  const start = useRef(null); // where a click on the molecule landed, if any
  const active = phase !== "done";

  // Hold the page's own entrance until the halves start to part (the helix
  // lets it go partway through opening); make sure it is free once done.
  useLayoutEffect(() => {
    const html = document.documentElement;
    if (phase === "idle") html.classList.add("is-loading");
    if (phase === "done") html.classList.remove("is-loading");
  }, [phase]);

  // While up: no scrolling, and everything behind is out of reach.
  useEffect(() => {
    if (!active) return;
    holdScroll();
    const behind = [".skip-link", ".site-nav", "#mobile-menu", "#main", ".site-footer"]
      .map((s) => document.querySelector(s))
      .filter(Boolean);
    behind.forEach((el) => el.setAttribute("inert", ""));
    // Focus the dialog itself, so screen readers announce it; Tab reaches the
    // button, and Enter opens from anywhere.
    dialog.current?.focus({ preventScroll: true });
    return () => {
      behind.forEach((el) => el.removeAttribute("inert"));
      releaseScroll();
    };
  }, [active]);

  const open = (point = null) => {
    if (phase !== "idle") return;
    start.current = point;
    markIntroSeen();
    setPhase("opening");
  };

  useEffect(() => {
    if (!active) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        markIntroSeen();
        setPhase("done");
      } else if (
        ["Enter", " ", "ArrowDown", "PageDown"].includes(e.key) &&
        e.target === dialog.current
      ) {
        e.preventDefault();
        open();
      }
    };
    // Scrolling down, or swiping up on a phone, opens it as well: it's what
    // most people try first.
    let wheel = 0;
    const onWheel = (e) => {
      wheel = Math.max(0, wheel + e.deltaY);
      if (wheel > 40) open();
    };
    let touchY = null;
    const onTouchStart = (e) => {
      touchY = e.touches[0]?.clientY ?? null;
    };
    const onTouchMove = (e) => {
      if (touchY == null) return;
      if (touchY - (e.touches[0]?.clientY ?? touchY) > 40) {
        touchY = null;
        open();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, [active, phase]);

  // As it opens, the caption's name becomes the homepage's: a copy of the
  // big heading appears in the caption's place at the caption's size, waits
  // while the fork runs, then rises and grows into the heading as the halves
  // part. The real heading stays hidden until the copy lands on it.
  useLayoutEffect(() => {
    if (phase !== "opening") return;
    return landName(dialog.current);
  }, [phase]);

  // The footer's replay mark: back to the top of the homepage, and play it
  useEffect(() => {
    const replay = () => {
      if (window.location.pathname.replace(/\/+$/, "") !== "") navigate("/", { animate: false });
      jumpTo(0);
      start.current = null;
      setPhase("idle");
    };
    window.addEventListener(REPLAY_EVENT, replay);
    return () => window.removeEventListener(REPLAY_EVENT, replay);
  }, []);

  if (!active) return null;
  return (
    <div
      ref={dialog}
      tabIndex={-1}
      className={`gate ${phase === "opening" ? "is-opening" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label={`${PROFILE.name}, biomedical engineering`}
    >
      <Helix
        opening={phase === "opening"}
        start={start}
        onPick={open}
        onDone={() => setPhase("done")}
      />
      <div className="gate__controls">
        {/* The dialog's label already says this, so it's not read twice */}
        <p className="gate__caption" aria-hidden="true">
          <span className="gate__name">{PROFILE.name}</span> <span className="gate__dot">·</span> Biomedical
          Engineering
        </p>
        <button type="button" className="gate__button" onClick={() => open()}>
          Enter
          <span className="visually-hidden"> the site</span>
        </button>
      </div>
    </div>
  );
}
