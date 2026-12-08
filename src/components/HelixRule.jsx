import { useEffect, useRef } from "react";
import { createHelix } from "../lib/helix.js";
import { prefersReducedMotion } from "../lib/motion.js";

// A thin band of the opening screen's double helix, used as a divider
// between homepage sections. It doesn't animate on its own: scrolling turns
// it and moves the pulse of colour along it, so it only changes when the
// page does. Where the mouse rests on it, the strands melt apart into a
// small bubble and the bases show as letters, as on the opening screen.
// Decorative, so hidden from assistive technology. Under reduced motion it is
// drawn once and stays still.

const readColors = (el) => {
  const cs = getComputedStyle(el);
  return {
    ink: cs.getPropertyValue("--ink-3").trim() || "#64635d",
    accent: cs.getPropertyValue("--accent").trim() || "#2b39c4",
  };
};

const FLAT = { yaw: -0.1, spin: 0, x: 0, y: 0 };

export default function HelixRule() {
  const canvas = useRef(null);

  useEffect(() => {
    const el = canvas.current;
    const helix = createHelix(el, readColors(el), { strip: true });
    const still = prefersReducedMotion();
    let frame = 0;
    let visible = false;
    // The melt bubble under the mouse, easing open and shut
    // (a smaller opening than the intro's, so it stays inside the band)
    const OPEN = 0.55;
    const melt = { u: 0, amount: 0, show: 0.3 };
    const hover = { on: false, u: 0 };
    let last = 0;

    const paint = (now = performance.now()) => {
      frame = 0;
      const dt = last ? Math.min(0.064, (now - last) / 1000) : 0;
      last = now;
      if (hover.on && melt.amount < 0.02) melt.u = hover.u;
      melt.u += (hover.u - melt.u) * Math.min(1, dt * 7);
      melt.amount += ((hover.on ? OPEN : 0) - melt.amount) * Math.min(1, dt * (hover.on ? 5 : 3));
      // How far this band has travelled up the screen, in px
      const travel = still ? 0 : window.innerHeight - el.getBoundingClientRect().top;
      const span = 2 * helix.half;
      const pulse = ((((travel * 0.03) % span) + span) % span) - helix.half;
      // Turned square to the viewer, so the band reads evenly end to end
      helix.draw(travel / 240, pulse, 0, FLAT, 0, melt);
      // keep going while the bubble is opening or closing
      if (Math.abs((hover.on ? OPEN : 0) - melt.amount) > 0.005) request();
      else last = 0;
    };
    const request = () => {
      if (visible && !frame) frame = requestAnimationFrame(paint);
    };
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      request();
    });
    seen.observe(el);
    const onResize = () => {
      helix.resize();
      paint();
    };
    const themeWatch = new MutationObserver(() => {
      helix.setColors(readColors(el));
      paint();
    });
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const onMove = (e) => {
      if (e.pointerType === "touch") return;
      const r = el.getBoundingClientRect();
      hover.on = true;
      hover.u = helix.axisAt(e.clientX - r.left, e.clientY - r.top);
      request();
    };
    const onLeave = () => {
      hover.on = false;
      request();
    };
    if (!still) {
      window.addEventListener("scroll", request, { passive: true });
      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerleave", onLeave);
    }
    window.addEventListener("resize", onResize);
    document.fonts?.ready.then(onResize);
    paint();
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      themeWatch.disconnect();
      window.removeEventListener("scroll", request);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div className="helix-rule wrap" aria-hidden="true">
      <canvas ref={canvas} className="helix-rule__canvas" />
    </div>
  );
}
