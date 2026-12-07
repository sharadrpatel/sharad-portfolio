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

const easeIn = (t) => t * t * t;

function Helix({ opening, onDone }) {
  const canvas = useRef(null);
  const field = useRef(null);
  const openedAt = useRef(0);
  const openingRef = useRef(opening);
  openingRef.current = opening;

  useEffect(() => {
    const helix = createHelix(canvas.current, { ink: INK, accent: ACCENT, glow });
    let frame;
    let finished = false;
    const t0 = performance.now();
    const tick = (now) => {
      const t = (now - t0) / 1000;
      // the pulse runs end to end every 7 s
      const span = helix.half * 2 + 6;
      const pulse = ((t / 7) % 1) * span - span / 2;
      let zip = 0;
      if (openingRef.current) {
        if (!openedAt.current) openedAt.current = now;
        const u = Math.min(1, (now - openedAt.current) / OPEN_MS);
        zip = easeIn(u) * 0.35 + u * 0.65;
        // the gap opens along the middle, across the whole screen
        const g = Math.max(0, (u - 0.35) / 0.65);
        field.current.style.setProperty("--gap", `${(g * g * 52).toFixed(2)}%`);
        if (u >= 1 && !finished) {
          finished = true;
          onDone();
          return;
        }
      }
      helix.draw(t, pulse, zip);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    let timer;
    const onResize = () => {
      clearTimeout(timer);
      timer = setTimeout(() => helix.resize(), 120);
    };
    window.addEventListener("resize", onResize);
    // Once the mono font arrives, measure again so the grid matches it
    document.fonts?.ready.then(() => helix.resize());
    field.current.classList.toggle("is-vertical", helix.vertical);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div className="helix" ref={field}>
      <canvas ref={canvas} className="helix__canvas" />
    </div>
  );
}

export default function Intro() {
  const [phase, setPhase] = useState(INTRO ? "idle" : "done");
  const dialog = useRef(null);
  const active = phase !== "done";

  // Hold the page's own entrance until the visitor opens it.
  useLayoutEffect(() => {
    document.documentElement.classList.toggle("is-loading", phase === "idle");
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
