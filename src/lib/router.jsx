// A deliberately tiny History-API router: the site only has a home page and
// case-study pages, so a routing library would be dead weight.
import { useEffect, useState } from "react";
import { glideTo, jumpTo } from "./scrolling.js";
import { morph, canMorph } from "./transition.js";

const listeners = new Set();
const emit = (restoreY) => listeners.forEach((fn) => fn(restoreY));

// The path on screen, so a transition knows which page it is leaving
let shown = typeof window === "undefined" ? "/" : window.location.pathname;

// Swap routes, as a view transition where the browser has them.
function change(restoreY, { source, animate = true } = {}) {
  const from = shown;
  const to = window.location.pathname;
  shown = to;
  if (animate && canMorph()) morph(() => emit(restoreY), { from, to, source });
  else emit(restoreY);
}

if (typeof window !== "undefined") {
  window.addEventListener("popstate", (e) => {
    // A hash-only step stays on the page, so there is nothing to transition
    const same = window.location.pathname === shown;
    change(e.state?.scrollY ?? null, { animate: !same });
  });
}

export function scrollToHash(hash, { instant = false } = {}) {
  const id = decodeURIComponent(hash.replace(/^#/, ""));
  const el = id && document.getElementById(id);
  if (!el) return false;
  if (instant) jumpTo(el);
  else glideTo(el);
  // Move focus for keyboard and screen-reader users without a second jump.
  if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
  el.focus({ preventScroll: true });
  return true;
}

// `source` is the link clicked, if any; `animate: false` skips the transition.
export function navigate(to, { source, animate } = {}) {
  const url = new URL(to, window.location.origin);
  if (url.pathname === window.location.pathname) {
    history.pushState({}, "", url.pathname + url.hash);
    if (url.hash) scrollToHash(url.hash);
    else glideTo(0);
    return;
  }
  // Remember where we were so the back button returns to the same spot.
  history.replaceState({ ...history.state, scrollY: window.scrollY }, "");
  history.pushState({}, "", url.pathname + url.hash);
  change(null, { source, animate });
}

export function useLocation() {
  const read = () => ({ path: window.location.pathname, hash: window.location.hash });
  const [loc, setLoc] = useState(read);

  useEffect(() => {
    const onChange = (restoreY) => setLoc({ ...read(), restoreY });
    listeners.add(onChange);
    return () => listeners.delete(onChange);
  }, []);

  return loc;
}

const isExternal = (href) => /^(https?:|mailto:|tel:)/.test(href) || /\.[a-z0-9]+$/i.test(href);

export function Link({ to, children, onClick, ...rest }) {
  if (isExternal(to)) {
    return (
      <a href={to} onClick={onClick} {...rest}>
        {children}
      </a>
    );
  }
  const handle = (e) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(to, { source: e.currentTarget });
  };
  return (
    <a href={to} onClick={handle} {...rest}>
      {children}
    </a>
  );
}
