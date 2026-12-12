// Scroll-linked progress. A registered element gets a `--p` custom property
// (0 → 1) that follows the scroll position in both directions, so every scene
// rewinds when you scroll back. One shared rAF loop does all the measuring,
// and elements far from the viewport are skipped.
//
// Everything else that follows the scroll (the nav, the helix dividers, the
// portrait's drift) joins the same loop with onScrollFrame, which runs every
// job's read before any job's write. Reading a position after a style write
// makes the browser lay out the page again on the spot, so interleaving the
// two costs a layout per element on every scrolled frame.
//
// CSS treats a missing --p as the finished state, e.g. var(--p, 1): under
// reduced motion nothing registers and every scene simply rests.
import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "./motion.js";

const clamp = (v) => Math.max(0, Math.min(1, v));

const MODES = {
  // Element rises from the bottom edge until its top reaches `end` of the viewport.
  enter: (r, vh, o) => clamp((vh - r.top) / (vh * (1 - (o.end ?? 0.45)))),
  // The whole trip: top enters at the bottom (0) until the bottom leaves at the top (1).
  through: (r, vh) => clamp((vh - r.top) / (vh + r.height)),
  // Reading line at `line` of the viewport moving down the element.
  read: (r, vh, o) => clamp((vh * (o.line ?? 0.6) - r.top) / r.height),
  // From the top crossing `from` of the viewport until the bottom crosses `to`.
  sweep: (r, vh, o) => {
    const from = o.from ?? 0.85;
    const to = o.to ?? 0.45;
    return clamp((vh * from - r.top) / (r.height + vh * (from - to)));
  },
  // Element scrolling off the top (0 while fully in place).
  exit: (r, vh, o) => clamp(-r.top / (r.height * (o.span ?? 0.85))),
  // A tall element with a sticky child: 0 when it pins, 1 when it lets go.
  pin: (r, vh) => clamp(-r.top / Math.max(1, r.height - vh)),
  // Starts `lead` viewports before the top enters; done once the bottom is in view.
  // Suits the last thing on a page, which can never scroll further up.
  land: (r, vh, o) => clamp((vh * (1 + (o.lead ?? 0.4)) - r.top) / (r.height + vh * (o.lead ?? 0.4))),
  // Page scroll from the very top, over `span` viewport heights.
  page: (r, vh, o) => clamp(window.scrollY / (vh * (o.span ?? 1))),
};

const items = new Set();
const jobs = new Set();
let frame = 0;
let listening = false;
const changed = [];

function measure() {
  frame = 0;
  const vh = window.innerHeight;
  // Reads: every position this frame needs, before anything is written
  changed.length = 0;
  for (const it of items) {
    const r = it.el.getBoundingClientRect();
    if (r.bottom < -vh || r.top > vh * 2) continue; // far away: leave as is
    const p = MODES[it.mode](r, vh, it.opts);
    if (Math.abs(p - it.last) < 0.0005) continue;
    it.last = p;
    changed.push(it);
  }
  for (const job of jobs) job.read?.(vh);
  // Writes
  for (const it of changed) {
    it.el.style.setProperty("--p", it.last.toFixed(4));
    it.opts.onProgress?.(it.last);
  }
  for (const job of jobs) job.write?.();
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(measure);
}

function listen() {
  if (listening) return;
  listening = true;
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
}

// Join the shared scroll loop: `read` (given the viewport height) may measure
// the page, `write` may change it. Both run on each frame the page scrolls or
// resizes, and once straight away. Returns a function that leaves the loop.
export function onScrollFrame(job) {
  jobs.add(job);
  listen();
  schedule();
  return () => jobs.delete(job);
}

// Ask for a frame of the shared loop without a scroll (an animation of one's own)
export const requestScrollFrame = () => schedule();

export function useScrub(mode = "enter", opts = {}) {
  const ref = useRef(null);
  const optsRef = useRef(opts);
  optsRef.current = opts;
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const it = {
      el,
      mode,
      last: -1,
      get opts() {
        return optsRef.current;
      },
    };
    items.add(it);
    listen();
    schedule();
    return () => {
      items.delete(it);
      el.style.removeProperty("--p");
    };
  }, [mode]);
  return ref;
}

// Re-measure after a layout change that no scroll event announces.
export function refreshScrub() {
  for (const it of items) it.last = -1;
  schedule();
}
