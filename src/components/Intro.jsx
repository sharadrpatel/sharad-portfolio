import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { INTRO, markIntroSeen } from "../lib/intro.js";
import { holdScroll, releaseScroll } from "../lib/scrolling.js";
import { createHelix } from "../lib/helix.js";
import { PROFILE } from "../data/profile.js";

// The opening screen: a DNA double helix drawn in text characters, turning
// slowly on a dark field while a pulse of light travels along it. It waits
// for the visitor. "Enter" unzips the helix from the middle outward, the way
// a replication fork opens, with the fork glowing as it runs. A line of light
// traces the seam behind it, and then the two halves of the dark field part
// along that seam, each carrying its own strand away, and the site comes up
// in between.
//
// Homepage only, once per session, never under reduced motion (see
// lib/intro.js). Enter opens, Esc skips. While it is up, the page behind it
// is inert, so keyboard and screen reader users meet only the button.

const OPEN_MS = 2000;
const INK = "rgb(214, 211, 203)";
const ACCENT = "rgb(169, 177, 255)";

const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp01 = (x) => Math.max(0, Math.min(1, x));

// Timeline, as shares of OPEN_MS: the fork runs over the first half; the
// halves start to part a little before it reaches the edges.
const ZIP_END = 0.5;
const PART_START = 0.36;
// The page's own entrance starts a little after, so the name is still rising
// as the top half uncovers it.
const RELEASE = 0.5;

function Helix({ opening, onDone }) {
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
    const helix = createHelix(canvasA.current, { ink: INK, accent: ACCENT });
    const copy = canvasB.current.getContext("2d");
    const html = document.documentElement;
    let split = 0;
    let span = 0;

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
      const [cx, cy] = helix.centre;
      el.style.setProperty("--origin", `${(helix.vertical ? cy : cx).toFixed(0)}px`);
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
      let boost = 0;
      if (openingRef.current) {
        if (!openedAt.current) openedAt.current = now;
        const u = clamp01((now - openedAt.current) / OPEN_MS);
        // The molecule spins up as the fork runs, then settles
        boost = Math.sin(clamp01(u / (ZIP_END * 1.3)) * Math.PI) * 2.4;
        zip = easeInOut(clamp01(u / ZIP_END));
        const part = easeInOut(clamp01((u - PART_START) / (1 - PART_START)));
        // The seam lights up behind the fork, as far as it has run, and
        // fades early as the halves move apart
        const reach = Math.min(1, (2 * helix.forkPx(zip)) / span);
        const glow = clamp01(zip * 4) * (1 - clamp01(part * 2.5));
        const away = helix.vertical ? "X" : "Y";
        const sizeB = (helix.vertical ? window.innerWidth : window.innerHeight) - split;
        halfA.style.transform = `translate${away}(${(-part * split).toFixed(1)}px)`;
        halfB.style.transform = `translate${away}(${(part * sizeB).toFixed(1)}px)`;
        seamA.style.transform = `translate${away}(${(-part * split).toFixed(1)}px) scale${helix.vertical ? "Y" : "X"}(${reach.toFixed(3)})`;
        seamB.style.transform = `translate${away}(${(part * sizeB).toFixed(1)}px) scale${helix.vertical ? "Y" : "X"}(${reach.toFixed(3)})`;
        el.style.setProperty("--glow", glow.toFixed(3));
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
      clock += dt * (1 + boost);
      // The pulse sweeps back and forth, easing at each end
      const pulse = helix.half * 0.9 * Math.sin(clock * 0.42);
      helix.draw(clock, pulse, zip);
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
    // Once the mono font arrives, measure again so the grid matches it
    document.fonts?.ready.then(layout);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div className="helix" ref={field}>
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

export default function Intro() {
  const [phase, setPhase] = useState(INTRO ? "idle" : "done");
  const dialog = useRef(null);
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

  const open = () => {
    if (phase !== "idle") return;
    markIntroSeen();
    setPhase("opening");
  };

  useEffect(() => {
    if (!active) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        markIntroSeen();
        setPhase("done");
      } else if (e.key === "Enter" && e.target === dialog.current) {
        e.preventDefault();
        open();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, phase]);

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
      <Helix opening={phase === "opening"} onDone={() => setPhase("done")} />
      <div className="gate__controls">
        <button type="button" className="gate__button" onClick={open}>
          Enter
          <span className="visually-hidden"> the site</span>
        </button>
      </div>
    </div>
  );
}
