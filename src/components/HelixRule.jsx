import { useEffect, useRef } from "react";
import { createHelix } from "../lib/helix.js";
import { prefersReducedMotion } from "../lib/motion.js";

// A thin band of the opening screen's double helix, used as a divider
// between homepage sections. It doesn't animate on its own: scrolling turns
// it and moves the pulse of colour along it, so it only changes when the
// page does. Decorative, so hidden from assistive technology. Under reduced
// motion it is drawn once and stays still.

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

    const paint = () => {
      frame = 0;
      // How far this band has travelled up the screen, in px
      const travel = still ? 0 : window.innerHeight - el.getBoundingClientRect().top;
      const span = 2 * helix.half;
      const pulse = ((((travel * 0.03) % span) + span) % span) - helix.half;
      // Turned square to the viewer, so the band reads evenly end to end
      helix.draw(travel / 240, pulse, 0, FLAT);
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
    if (!still) window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", onResize);
    document.fonts?.ready.then(onResize);
    paint();
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      themeWatch.disconnect();
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div className="helix-rule wrap" aria-hidden="true">
      <canvas ref={canvas} className="helix-rule__canvas" />
    </div>
  );
}
