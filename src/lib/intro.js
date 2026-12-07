// Whether the opening screen shows on this page load. Decided once, at
// startup.
//
// It shows on the homepage, opened at the top, once per browser session, and
// never under reduced motion. Links to a case study or a section go straight
// there. `?intro=show` in the address shows it every time (for previewing),
// and `?intro=off` turns it off.
import { prefersReducedMotion } from "./motion.js";

const KEY = "sp-intro-seen";

function decide() {
  if (typeof window === "undefined" || prefersReducedMotion()) return false;
  const p = new URLSearchParams(window.location.search).get("intro");
  if (p === "off") return false;
  if (p === "show") return true;
  const path = window.location.pathname.replace(/\/+$/, "");
  if (path !== "" || window.location.hash) return false;
  try {
    return !sessionStorage.getItem(KEY);
  } catch {
    return true;
  }
}

export const INTRO = decide();

// Play the opening again (the replay mark in the footer). Intro.jsx listens.
export const REPLAY_EVENT = "sp:replay-intro";
export function replayIntro() {
  if (prefersReducedMotion()) return;
  window.dispatchEvent(new Event(REPLAY_EVENT));
}

export function markIntroSeen() {
  try {
    sessionStorage.setItem(KEY, "1");
  } catch {
    /* private mode: the opening may show again, which is harmless */
  }
}
