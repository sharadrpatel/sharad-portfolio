import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { INTRO, markIntroSeen } from "../lib/intro.js";
import { holdScroll, releaseScroll } from "../lib/scrolling.js";
import { createHelix } from "../lib/helix.js";
import { PROFILE } from "../data/profile.js";

// The opening screen: a DNA double helix drawn in text characters, turning
// slowly on a dark field while a pulse of light travels along it. It waits
// for the visitor. "Enter" unzips the helix from the middle outward, the way
// a replication fork opens, and the site appears in the gap between the
// strands.
//
// Homepage only, once per session, never under reduced motion (see
// lib/intro.js). Enter opens, Esc skips. While it is up, the page behind it
// is inert, so keyboard and screen reader users meet only the button.

const OPEN_MS = 1800;
const INK = "rgb(214, 211, 203)";
const ACCENT = "rgb(169, 177, 255)";

const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// Soft colour fields that drift behind the molecule. Each one's path is the
// sum of two slow sine waves per axis at unrelated frequencies, so it never
// quite repeats and never moves at a constant speed; its size breathes too.
// x and y amplitudes are fractions of the screen; f are radians per second.
const BLOBS = [
  { ax: [0.3, 0.12], fx: [0.071, 0.163], ay: [0.18, 0.08], fy: [0.089, 0.211], fs: 0.13, p: 0.0 },
  { ax: [0.26, 0.1], fx: [0.057, 0.191], ay: [0.22, 0.07], fy: [0.077, 0.149], fs: 0.11, p: 2.1 },
  { ax: [0.34, 0.08], fx: [0.049, 0.137], ay: [0.16, 0.1], fy: [0.101, 0.173], fs: 0.17, p: 4.2 },
  { ax: [0.22, 0.14], fx: [0.083, 0.121], ay: [0.24, 0.06], fy: [0.061, 0.197], fs: 0.09, p: 1.3 },
  { ax: [0.28, 0.09], fx: [0.067, 0.181], ay: [0.2, 0.09], fy: [0.093, 0.131], fs: 0.15, p: 5.4 },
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
      let zip = 0;
      let boost = 0;
      if (openingRef.current) {
        if (!openedAt.current) openedAt.current = now;
        const u = Math.min(1, (now - openedAt.current) / OPEN_MS);
        // The molecule spins up as it opens, then the strands part from the
        // middle out and ride away to the edges.
        boost = Math.sin(Math.min(1, u * 1.4) * Math.PI) * 3;
        zip = easeInOut(Math.min(1, u * 1.15));
        // The gap between the dark halves widens with a soft edge, so the
        // page comes up through it rather than behind a hard line.
        const g = easeInOut(Math.max(0, (u - 0.2) / 0.8));
        const reach = (helix.vertical ? window.innerWidth : window.innerHeight) * 0.62;
        const gap = g * reach;
        el.style.setProperty("--gap", `${gap.toFixed(1)}px`);
        el.style.setProperty("--feather", `${Math.min(gap * 0.7, 120).toFixed(1)}px`);
        el.style.setProperty("--open", u.toFixed(3));
        // Let the page's own entrance (the name rising, the rest fading in)
        // start as the gap reaches it, so the two motions run together.
        if (!released && u >= 0.32) {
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
      // The colour fields use real time, not the spun-up clock
      const T = now / 1000;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      for (let i = 0; i < blobs.length; i++) {
        const b = BLOBS[i];
        const x = (b.ax[0] * Math.sin(T * b.fx[0] + b.p) + b.ax[1] * Math.sin(T * b.fx[1] + b.p * 1.7)) * vw;
        const y = (b.ay[0] * Math.sin(T * b.fy[0] + b.p * 0.6) + b.ay[1] * Math.sin(T * b.fy[1] + b.p * 2.3)) * vh;
        const k = 1 + 0.16 * Math.sin(T * b.fs + b.p);
        blobs[i].style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${k.toFixed(3)})`;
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

  // Hold the page's own entrance until the gap starts to open (the helix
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
