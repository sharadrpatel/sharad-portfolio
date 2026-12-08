// Page transitions between the homepage and case studies (View Transitions
// API). Two things carry across: the project's title, which grows from its
// row, card or plate into the case-study heading (and shrinks back on the way
// home), and its catalog code (e.g. "R.01"), which moves into the breadcrumb.
// Everything else dips to paper and the new page rises in (motion.css).
//
// Titles opt in with data-morph="<slug>" and codes with data-morph-code="<slug>";
// the case page marks its own with data-case-title and data-case-code. Names
// are assigned per transition, only to the one visible element on each side,
// so a name is never used twice (which would cancel the transition).
//
// Browsers without the API, and visitors who prefer reduced motion, get the
// plain instant route change.
import { flushSync } from "react-dom";
import { prefersReducedMotion } from "./motion.js";

const caseSlug = (path) => path.replace(/\/+$/, "").match(/^\/work\/([\w-]+)$/)?.[1] ?? null;

export function canMorph() {
  return (
    typeof document !== "undefined" &&
    typeof document.startViewTransition === "function" &&
    !prefersReducedMotion() &&
    !document.querySelector(".gate")
  );
}

const shown = (el) => {
  const r = el.getBoundingClientRect();
  return r.width > 0 && r.height > 0;
};
const onScreen = (el) => {
  const r = el.getBoundingClientRect();
  return r.bottom > 0 && r.top < window.innerHeight && r.right > 0 && r.left < window.innerWidth;
};

// The match to carry across: inside `within` if one is; else the one nearest
// the clicked link `near` (it may sit just off screen, e.g. a row title above
// its opened brief), as long as it is within a screen's height of it; else
// the on-screen one nearest the middle.
function pick(selector, { near, within } = {}) {
  const all = [...document.querySelectorAll(selector)].filter(shown);
  if (within) {
    const inside = all.find((el) => within.contains(el) && onScreen(el));
    if (inside) return inside;
  }
  const r = near?.getBoundingClientRect();
  const cx = r ? r.left + r.width / 2 : window.innerWidth / 2;
  const cy = r ? r.top + r.height / 2 : window.innerHeight / 2;
  const dist = (el) => {
    const b = el.getBoundingClientRect();
    return Math.hypot(b.left + b.width / 2 - cx, b.top + b.height / 2 - cy);
  };
  const pool = r ? all.filter((el) => dist(el) < window.innerHeight) : all.filter(onScreen);
  if (!pool.length) return null;
  return pool.reduce((best, el) => (dist(el) < dist(best) ? el : best));
}

const named = new Set();
function name(el, n) {
  if (!el) return;
  el.style.viewTransitionName = n;
  named.add(el);
}
function clearNames() {
  named.forEach((el) => (el.style.viewTransitionName = ""));
  named.clear();
}

// The project's title and code on whichever page is showing.
function ends(slug, { near, within, onCase }) {
  if (onCase) {
    return {
      title: document.querySelector("[data-case-title]"),
      code: document.querySelector("[data-case-code]"),
    };
  }
  if (!slug) return {};
  return {
    title: pick(`[data-morph="${slug}"]`, { near, within }),
    code: pick(`[data-morph-code="${slug}"]`, { near, within }),
  };
}

// Run `update` (which renders the new route) inside a view transition.
// `source` is the link that was clicked, if any.
export function morph(update, { from, to, source }) {
  const fromSlug = caseSlug(from);
  const toSlug = caseSlug(to);
  const html = document.documentElement;

  // Outgoing end: the case heading when leaving a case study for elsewhere;
  // otherwise the title of the project being opened, nearest the link (a row,
  // a card, a plate, or "Next case study").
  clearNames();
  // Toward a case study the heading grows in; back out of one, it shrinks away
  html.classList.add("is-paging", toSlug ? "is-paging-open" : "is-paging-close");
  const old = fromSlug && !toSlug ? ends(null, { onCase: true }) : ends(toSlug, { near: source });

  const t = document.startViewTransition(() => {
    clearNames();
    html.classList.add("vt-landing");
    flushSync(update);
    // Incoming end: the case heading, or, back on the homepage, the title of
    // the project just left (inside the section the link points to, if any).
    const hash = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    const next = toSlug ? ends(null, { onCase: true }) : ends(fromSlug, { within: hash || null });
    if (old.title && next.title) name(next.title, "case-title");
    if (old.code && next.code) name(next.code, "case-code");
  });

  // Named now, so the old page is captured with them
  name(old.title, "case-title");
  name(old.code, "case-code");

  // A skipped transition (say, the page was hidden) still swaps the route
  t.ready.catch(() => {});
  t.finished
    .finally(() => {
      clearNames();
      html.classList.remove("vt-landing", "is-paging", "is-paging-open", "is-paging-close");
    })
    .catch(() => {});
  return t;
}
