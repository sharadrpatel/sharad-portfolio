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

const OPEN_MS = 1500;
const INK = "rgb(214, 211, 203)";
const ACCENT = "rgb(169, 177, 255)";
const glow = (a) => `rgba(120, 132, 255, ${a})`;

const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// Soft colour fields that drift behind the molecule, each on its own slow
// path (see .helix__blob in motion.css).
const BLOBS = 4;

function Helix({ opening, onDone }) {
  const canvas = useRef(null);
  const field = useRef(null);
  const openedAt = useRef(0);
  const openingRef = useRef(opening);
  openingRef.current = opening;

  useEffect(() => {
    const helix = createHelix(canvas.current, { ink: INK, accent: ACCENT, glow });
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
      // the pulse runs end to end every 7 s
      const span = helix.half * 2 + 6;
      const pulse = ((clock / 7) % 1) * span - span / 2;
      helix.draw(clock, pulse, zip);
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
      {Array.from({ length: BLOBS }, (_, i) => (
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
