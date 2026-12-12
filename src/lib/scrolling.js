// Scrolling: the browser's own scroller, plus programmatic scrolling and
// scroll locking. Wheel, trackpad and touch scrolling are left entirely to the
// browser, which scrolls on its own thread and so stays smooth even while a
// frame's script runs long. (Smoothing it in script, as this site once did
// with Lenis, made the page's movement wait on each frame and trail the hand.)
import { prefersReducedMotion } from "./motion.js";

let holds = 0;

// Stop the page scrolling while something else owns the screen (intro, mobile
// menu). Counted, so overlapping holds release correctly.
export function holdScroll() {
  holds++;
  document.documentElement.classList.add("is-scroll-locked");
}

export function releaseScroll() {
  holds = Math.max(0, holds - 1);
  if (holds > 0) return;
  document.documentElement.classList.remove("is-scroll-locked");
}

// Glide to an element or y position. Element targets land below the fixed nav
// via scroll-padding-top in base.css, which scrollIntoView respects.
export function glideTo(target) {
  const behavior = prefersReducedMotion() ? "auto" : "smooth";
  if (typeof target === "number") window.scrollTo({ top: target, behavior });
  else target.scrollIntoView({ behavior, block: "start" });
}

// Jump without animation (route changes, restoring the back-button position)
// to a y position or an element.
export function jumpTo(target) {
  if (typeof target === "number") window.scrollTo({ top: target, behavior: "instant" });
  else target.scrollIntoView({ behavior: "instant", block: "start" });
}

// Tell the scroller the page changed height. The browser measures for itself,
// so there is nothing to do; kept so callers needn't change.
export function remeasureScroll() {}
