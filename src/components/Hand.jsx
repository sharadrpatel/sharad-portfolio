import { useEffect, useRef } from "react";
import { createHand } from "../lib/hand.js";
import { prefersReducedMotion } from "../lib/motion.js";

const HOLD = 1200; // ms the thumb rests against each fingertip
const SPEED = 4.2; // how quickly it moves on (higher is quicker)

const colorsOf = (el) => {
  const s = getComputedStyle(el);
  return { ink: s.getPropertyValue("--hand-ink").trim(), accent: s.getPropertyValue("--hand-thumb").trim() };
};

// The hand on the first screen. Once the page is in view the thumb touches
// each finger in turn and opens again, a single time; after that it moves only
// for the visitor, to whichever finger the cursor is over or a tap lands on.
// It draws only while something is moving. Under reduced motion it holds still.
export default function Hand() {
  const wrap = useRef(null);
  const canvas = useRef(null);

  useEffect(() => {
    const el = wrap.current;
    const html = document.documentElement;
    const still = prefersReducedMotion();
    const hand = createHand(canvas.current, colorsOf(el));
    const at = [0, 0, 0, 0]; // how far the thumb is against each finger
    const look = { yaw: 0, pitch: 0 };
    const aim = { finger: -1, yaw: 0, pitch: 0 };
    let queue = [];
    let next = 0; // when the queue moves on
    let frame = 0;
    let last = 0;
    let seen = true;
    let played = false;

    const paint = () => hand.draw({ at, ...look });

    const tick = (now) => {
      frame = 0;
      // Thirty frames a second is plenty for characters
      if (now - last < 30) {
        frame = requestAnimationFrame(tick);
        return;
      }
      const dt = Math.min(0.06, (now - last) / 1000);
      last = now;
      if (queue.length && now >= next) {
        aim.finger = queue.shift();
        next = now + HOLD;
      }
      const ease = 1 - Math.exp(-dt * SPEED);
      let moving = queue.length > 0;
      for (let i = 0; i < 4; i++) {
        const gap = (aim.finger === i ? 1 : 0) - at[i];
        if (Math.abs(gap) > 0.004) moving = true;
        at[i] += Math.abs(gap) > 0.004 ? gap * ease : gap;
      }
      for (const k of ["yaw", "pitch"]) {
        const gap = aim[k] - look[k];
        if (Math.abs(gap) > 0.002) moving = true;
        look[k] += Math.abs(gap) > 0.002 ? gap * ease : gap;
      }
      paint();
      if (moving) wake();
    };
    const wake = () => {
      if (frame || !seen) return;
      const now = performance.now();
      if (now - last > 100) last = now - 33;
      frame = requestAnimationFrame(tick);
    };

    // The one pass by itself, once nothing covers the page (the opening
    // screen and the phone menu both hold the scroll while they are up)
    const play = () => {
      if (still || played || !seen || html.classList.contains("is-scroll-locked")) return;
      played = true;
      queue = [0, 1, 2, 3, -1];
      next = performance.now() + 700;
      wake();
    };
    const covered = new MutationObserver(play);
    covered.observe(html, { attributes: true, attributeFilter: ["class"] });
    const theme = new MutationObserver(() => {
      hand.setColors(colorsOf(el));
      paint();
    });
    theme.observe(html, { attributes: true, attributeFilter: ["data-theme"] });

    const inView = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (!seen) return;
      play();
      wake();
    });
    inView.observe(el);

    const size = new ResizeObserver(() => {
      hand.resize();
      paint();
    });
    size.observe(el);
    // The characters are measured, so do it again once their font is here
    let gone = false;
    document.fonts?.load('500 8px "DM Mono"', "@").then(() => {
      if (gone) return;
      hand.resize();
      paint();
    });

    const onMove = (e) => {
      if (still || (e.pointerType === "touch" && e.type === "pointermove")) return;
      const box = el.getBoundingClientRect();
      const x = e.clientX - box.left;
      const y = e.clientY - box.top;
      played = true;
      queue = [];
      aim.finger = hand.nearest(x);
      if (e.pointerType !== "touch") {
        aim.yaw = (x / box.width - 0.5) * 0.5;
        aim.pitch = (y / box.height - 0.5) * 0.22;
      }
      wake();
    };
    const onLeave = (e) => {
      if (still || e.pointerType === "touch") return;
      Object.assign(aim, { finger: -1, yaw: 0, pitch: 0 });
      wake();
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("click", onMove);
    el.addEventListener("pointerleave", onLeave);

    return () => {
      gone = true;
      cancelAnimationFrame(frame);
      covered.disconnect();
      theme.disconnect();
      inView.disconnect();
      size.disconnect();
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("click", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div className="hero__hand" ref={wrap}>
      <canvas
        ref={canvas}
        role="img"
        aria-label="The bones of a hand, drawn in text characters. The thumb touches each fingertip in turn."
      />
    </div>
  );
}
