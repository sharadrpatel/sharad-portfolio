import { useEffect, useRef, useState } from "react";
import { beat, createHeart, loadHeart, onPage, REST } from "../lib/heart.js";
import { prefersReducedMotion } from "../lib/motion.js";

const PERIOD = 1150; // ms a beat, about 52 a minute
const FRAME = 30; // ms between drawings, at least

const START = 0.75; // where in the beat it starts: at rest, just before one

const colorsOf = (el) => {
  const s = getComputedStyle(el);
  return { ink: s.getPropertyValue("--heart-ink").trim(), accent: s.getPropertyValue("--heart-coronary").trim() };
};

// The beating heart on the first screen. It turns a little toward the cursor,
// and a click or tap pauses it. It stops drawing whenever it is out of view,
// covered, or between beats, and holds still under reduced motion.
export default function Heart() {
  const button = useRef(null);
  const canvas = useRef(null);
  const control = useRef(null); // sets the drawing going again
  const [paused, setPaused] = useState(false);
  const [still] = useState(prefersReducedMotion);
  const [surface, setSurface] = useState(null);
  const running = useRef(true);

  useEffect(() => {
    let gone = false;
    // If this fails the page is only missing a picture
    loadHeart().then((s) => !gone && setSurface(s), () => {});
    return () => {
      gone = true;
    };
  }, []);

  useEffect(() => {
    if (!surface) return;
    const el = button.current;
    const html = document.documentElement;
    const hero = el.closest(".hero");
    const heart = createHeart(canvas.current, colorsOf(el), surface);
    const look = { yaw: 0, pitch: 0 };
    const aim = { yaw: 0, pitch: 0 };
    let phase = START;
    let seen = true;
    let frame = 0;
    let last = 0;
    let drawn = "";

    // The opening screen and the phone menu hold the scroll while they are up
    const covered = () => html.classList.contains("is-scroll-locked");

    const paint = (force) => {
      const pose = { ...(still ? REST : beat(phase)), ...look };
      const key = Object.values(pose).map((v) => v.toFixed(3)).join();
      if (!force && key === drawn) return; // between beats nothing moves
      drawn = key;
      heart.draw(pose);
    };

    const tick = (now) => {
      frame = 0;
      if (!seen || covered()) return;
      const dt = now - last;
      if (dt >= FRAME) {
        last = now;
        const step = Math.min(dt, 80);
        if (running.current) phase = (phase + step / PERIOD) % 1;
        let turning = false;
        for (const k of ["yaw", "pitch"]) {
          const gap = aim[k] - look[k];
          const far = Math.abs(gap) > 0.002;
          look[k] += far ? gap * (1 - Math.exp(-step / 220)) : gap;
          turning ||= far;
        }
        paint();
        if (!running.current && !turning) return;
      }
      frame = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!still && !frame) frame = requestAnimationFrame(tick);
    };

    control.current = wake;

    const cover = new MutationObserver(wake);
    cover.observe(html, { attributes: true, attributeFilter: ["class"] });
    const theme = new MutationObserver(() => {
      heart.setColors(colorsOf(el));
      paint(true);
    });
    theme.observe(html, { attributes: true, attributeFilter: ["data-theme"] });
    const inView = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      wake();
    });
    inView.observe(el);
    const measure = () => {
      heart.resize();
      paint(true);
    };
    const size = new ResizeObserver(measure);
    size.observe(el);
    // The characters are measured, so do it again once their font is here
    let gone = false;
    document.fonts?.load('500 8px "DM Mono"', "@").then(() => !gone && measure());

    const onMove = (e) => {
      if (e.pointerType === "touch") return;
      const box = hero.getBoundingClientRect();
      aim.yaw = ((e.clientX - box.left) / box.width - 0.6) * 0.75;
      aim.pitch = ((e.clientY - box.top) / box.height - 0.5) * 0.3;
      wake();
    };
    const onLeave = () => {
      Object.assign(aim, { yaw: 0, pitch: 0 });
      wake();
    };
    hero.addEventListener("pointermove", onMove);
    hero.addEventListener("pointerleave", onLeave);

    const self = {
      cells() {
        phase = START;
        for (const k of ["yaw", "pitch"]) look[k] = aim[k] = 0;
        paint(true);
        const { list, ...rest } = heart.cells();
        const box = canvas.current.getBoundingClientRect();
        return { ...rest, list: list.map(([x, y, ...c]) => [x + box.left, y + box.top, ...c]) };
      },
      show(on) {
        if (canvas.current) canvas.current.style.visibility = on ? "" : "hidden";
      },
    };
    onPage.current = self;

    return () => {
      gone = true;
      if (onPage.current === self) onPage.current = null;
      control.current = null;
      cancelAnimationFrame(frame);
      cover.disconnect();
      theme.disconnect();
      inView.disconnect();
      size.disconnect();
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
    };
  }, [still, surface]);

  const drawing = <canvas ref={canvas} className={surface ? "is-ready" : undefined} role="img" aria-label="A heart, drawn in text characters." />;
  // With nothing to pause, it is only a picture
  if (still) return <div className="hero__heart" ref={button}>{drawing}</div>;
  return (
    <button
      type="button"
      className="hero__heart"
      ref={button}
      aria-label={paused ? "Restart the beating heart" : "Pause the beating heart"}
      onClick={() => {
        running.current = paused;
        setPaused(!paused);
        control.current?.();
      }}
    >
      {drawing}
    </button>
  );
}
