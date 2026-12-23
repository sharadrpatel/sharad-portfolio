import { useEffect, useMemo, useRef, useState, useId } from "react";
import { GAMMA_DEFAULT, trace } from "../lib/duffing.js";
import { onScrollFrame } from "../lib/scroll.js";
import { prefersReducedMotion } from "../lib/motion.js";

// The hero's one picture: a forced Duffing oscillator, integrated in the
// browser and drawn in phase space (position against velocity). It draws
// itself once, after the opening screen; from then on scrolling is time, and
// a point travels along the curve and rewinds on the way back up.
const TAIL = 90;

// Cropped to the curve rather than the axes it was computed on
const VIEW = "22 72 356 256";

export default function Attractor() {
  const { xy, d } = useMemo(() => trace(GAMMA_DEFAULT), []);
  const [drawing, setDrawing] = useState(true);
  const uid = useId();
  const head = useRef(null);
  const tail = useRef(null);

  // The first 1.1 screens of scroll play the whole run
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let last = -1;
    let i = 0;
    return onScrollFrame({
      read(vh) {
        i = Math.round(Math.min(1, Math.max(0, window.scrollY / (vh * 1.1))) * (xy.length - 1));
      },
      write() {
        if (i === last) return;
        last = i;
        head.current?.setAttribute("cx", xy[i][0].toFixed(1));
        head.current?.setAttribute("cy", xy[i][1].toFixed(1));
        const run = xy.slice(Math.max(0, i - TAIL), i + 1);
        tail.current?.setAttribute("d", i > 0 ? "M" + run.map(([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`).join("L") : "");
      },
    });
  }, [xy]);

  return (
    <svg className="attractor" viewBox={VIEW} role="img" aria-labelledby={uid}>
      <title id={uid}>
        The path of a chaotic oscillator, looping around two resting points and jumping between them.
      </title>
      <path
        className={`attractor__line ${drawing ? "is-drawing" : ""}`}
        d={d}
        pathLength="1"
        onAnimationEnd={() => setDrawing(false)}
      />
      <path ref={tail} className="attractor__tail" d="" />
      <circle ref={head} className="attractor__head" cx={xy[0][0]} cy={xy[0][1]} r="3.4" />
    </svg>
  );
}
