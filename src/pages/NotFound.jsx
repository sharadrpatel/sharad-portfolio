import { useEffect, useRef } from "react";
import { Link } from "../lib/router.jsx";
import { createHelix } from "../lib/helix.js";
import { prefersReducedMotion } from "../lib/motion.js";

// A band of the site's text-drawn helix, melted open in the middle to show
// its bases, with one pair wrong: G across from T, where a C belongs. A
// point mutation, for an address that doesn't match anything. It turns
// slowly while on screen (not under reduced motion) and is decorative.

const readColors = (el) => {
  const cs = getComputedStyle(el);
  return {
    ink: cs.getPropertyValue("--ink-3").trim() || "#64635d",
    accent: cs.getPropertyValue("--accent").trim() || "#2b39c4",
  };
};

// Base pair 0 of the helix's fixed sequence is a G; it gets a T opposite.
const MARK = { n: 0 };
// Opened only a little, so each pair's letters sit close enough to read as a pair
const OPEN = { u: 0, amount: 0.5, show: 0.28 };
const LOOK = { yaw: -0.1, spin: 0, x: 0, y: 0 };
// Where it rests: the mismatched rung lying across the view, full length
const REST = 0;

function Mutation() {
  const canvas = useRef(null);

  useEffect(() => {
    const el = canvas.current;
    const size = () => (el.clientHeight > 170 ? 11 : 9);
    let helix = createHelix(el, readColors(el), { strip: true, size: size() });
    const still = prefersReducedMotion();
    let frame = 0;
    let visible = true;
    const start = performance.now();
    const paint = (now) => {
      // A slow sway either side of the rest angle, so the letters keep reading
      const t = still ? REST : REST + Math.sin((now - start) / 2600) * 0.35;
      helix.draw(t / 0.55, 1e3, 0, LOOK, 0, OPEN, MARK);
      frame = !still && visible ? requestAnimationFrame(paint) : 0;
    };
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) frame = requestAnimationFrame(paint);
    });
    seen.observe(el);
    const rebuild = () => {
      helix = createHelix(el, readColors(el), { strip: true, size: size() });
      paint(performance.now());
    };
    const themeWatch = new MutationObserver(() => {
      helix.setColors(readColors(el));
      paint(performance.now());
    });
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    window.addEventListener("resize", rebuild);
    document.fonts?.ready.then(rebuild);
    paint(start);
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      themeWatch.disconnect();
      window.removeEventListener("resize", rebuild);
    };
  }, []);

  return (
    <figure className="not-found__figure" aria-hidden="true">
      <canvas ref={canvas} className="not-found__helix" />
      <figcaption className="not-found__note">
        <span className="not-found__pair">G·T</span> A mismatch: T across from G, where a C belongs
      </figcaption>
    </figure>
  );
}

export default function NotFound() {
  return (
    <section className="not-found" aria-labelledby="nf-title">
      <div className="wrap row page-head">
        <p className="row__name">404</p>
        <div className="row__body">
          <h1 id="nf-title" className="page-head__title">This page doesn't exist.</h1>
          <p className="case__summary">
            The link might be out of date. Try starting from <Link to="/">the homepage</Link>.
          </p>
        </div>
      </div>
      <div className="wrap">
        <Mutation />
      </div>
    </section>
  );
}
