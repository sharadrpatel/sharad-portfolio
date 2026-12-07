import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { INTRO, markIntroSeen } from "../lib/intro.js";
import { holdScroll, releaseScroll } from "../lib/scrolling.js";
import { createHelix } from "../lib/helix.js";
import { PROFILE } from "../data/profile.js";

// The opening screen: a DNA double helix drawn in text characters, turning
// slowly on a dark field while a pulse of light travels along it. It waits
// for the visitor. "Enter" dissolves the helix character by character, then
// the dark field fades into the page while the page's own entrance plays.
//
// Homepage only, once per session, never under reduced motion (see
// lib/intro.js). Enter opens, Esc skips. While it is up, the page behind it
// is inert, so keyboard and screen reader users meet only the button.

const OPEN_MS = 1400;
const INK = "rgb(214, 211, 203)";
const ACCENT = "rgb(169, 177, 255)";

const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// Two faint colour fields drift behind the molecule. Each one's path is the
// sum of two slow sine waves per axis at unrelated frequencies, so it never
// quite repeats and never moves at a constant speed.
// x and y amplitudes are fractions of the screen; f are radians per second.
const BLOBS = [
  { ax: [0.22, 0.08], fx: [0.043, 0.113], ay: [0.12, 0.05], fy: [0.061, 0.149], p: 0.0 },
  { ax: [0.24, 0.07], fx: [0.037, 0.097], ay: [0.14, 0.05], fy: [0.053, 0.131], p: 3.3 },
];

function Helix({ opening, onDone }) {
  const canvas = useRef(null);
  const field = useRef(null);
  const openedAt = useRef(0);
  const openingRef = useRef(opening);
  openingRef.current = opening;

  useEffect(() => {
    const helix = createHelix(canvas.current, { ink: INK, accent: ACCENT });
    const blobs = [...field.current.querySelectorAll(".helix__blob")];
    const html = document.documentElement;
    const el = field.current;
    let frame;
    let finished = false;
    let released = false;
    let clock = 0;
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(64, now - last) / 1000;
      last = now;
      let dissolve = 0;
      if (openingRef.current) {
        if (!openedAt.current) openedAt.current = now;
        const u = Math.min(1, (now - openedAt.current) / OPEN_MS);
        // 0–55%: the characters drop away. 30–100%: the dark field fades
        // into the page, and the page's entrance plays as it does.
        dissolve = easeInOut(Math.min(1, u / 0.55)) * 1.2;
        el.style.setProperty("--open", easeInOut(Math.max(0, (u - 0.3) / 0.7)).toFixed(3));
        if (!released && u >= 0.3) {
          released = true;
          html.classList.remove("is-loading");
        }
        if (u >= 1 && !finished) {
          finished = true;
          onDone();
          return;
        }
      }
      clock += dt;
      // The pulse sweeps back and forth, easing at each end
      const pulse = helix.half * 0.9 * Math.sin(clock * 0.42);
      helix.draw(clock, pulse, dissolve);
      // The colour fields use real time, not the spun-up clock
      const T = now / 1000;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      for (let i = 0; i < blobs.length; i++) {
        const b = BLOBS[i];
        const x = (b.ax[0] * Math.sin(T * b.fx[0] + b.p) + b.ax[1] * Math.sin(T * b.fx[1] + b.p * 1.7)) * vw;
        const y = (b.ay[0] * Math.sin(T * b.fy[0] + b.p * 0.6) + b.ay[1] * Math.sin(T * b.fy[1] + b.p * 2.3)) * vh;
        blobs[i].style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    let timer;
    const onResize = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        helix.resize();
        el.classList.toggle("is-vertical", helix.vertical);
      }, 120);
    };
    window.addEventListener("resize", onResize);
    // Once the mono font arrives, measure again so the grid matches it
    document.fonts?.ready.then(() => helix.resize());
    el.classList.toggle("is-vertical", helix.vertical);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div className="helix" ref={field}>
      {BLOBS.map((_, i) => (
        <span key={i} className={`helix__blob helix__blob--${i + 1}`} />
      ))}
      <canvas ref={canvas} className="helix__canvas" />
    </div>
  );
}

export default function Intro() {
  const [phase, setPhase] = useState(INTRO ? "idle" : "done");
  const dialog = useRef(null);
  const active = phase !== "done";

  // Hold the page's own entrance until the dark field starts to fade (the
  // helix lets it go partway through opening); make sure it is free once done.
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
