import { MODELING_FEATURE, SCUDEM_FEATURE, DESIGN } from "../data/work.js";
import { Link } from "../lib/router.jsx";
import { Arrow } from "../components/ui.jsx";
import { FigureArt } from "../components/figures.jsx";
import Reveal from "../components/Reveal.jsx";

// The few projects worth opening first, each as a full-width row: what it
// is in a sentence, the one number that shows it worked, and its best
// figure. Everything else is in the index below. `figure` overrides the
// project's lead figure where another one says more at this size.
const BICEPS = DESIGN.find((w) => w.slug === "distal-biceps-repair");
const PICKS = [
  {
    w: MODELING_FEATURE,
    line: "We adapted a coronary artery healing model to self-expanding leg stents. Fit only to normally sized pig stents, it predicted the regrowth in oversized ones without retuning.",
    stat: { value: "69% vs 64%", label: "Blind prediction against the measured pigs" },
  },
  {
    w: BICEPS,
    line: "Senior design for CONMED: a tendon repair placed with a drill bit whose clutch stops it at the far side of the radius, before it can plunge toward the nerve.",
    stat: { value: "≤ 2 mm", label: "Plunge target for the clutch drill" },
  },
  {
    w: SCUDEM_FEATURE,
    figure: "ouroboros-volume",
    line: "Two models of AI model collapse when many models share the same data, then a follow-up paper that found what really drove the competition result.",
    stat: { value: "Outstanding", label: "SCUDEM 2025, the highest award level" },
  },
].filter((p) => p.w);

const pad = (n) => String(n).padStart(2, "0");

export default function Featured() {
  return (
    <section className="selected" aria-labelledby="featured-title">
      <div className="wrap">
        <div className="selected__head">
          <h3 id="featured-title" className="featured__title">
            Selected work
          </h3>
          <p className="selected__note">Where I'd start</p>
        </div>

        <ol className="selected__list">
          {PICKS.map(({ w, figure, line, stat }, i) => (
            <Reveal as="li" key={w.slug} className="pick">
              <Link to={`/work/${w.slug}`} className="pick__link">
                <span className="pick__plate" aria-hidden="true">
                  <FigureArt name={figure ?? w.figure} />
                </span>
                <span className="pick__text">
                  <span className="pick__meta">
                    <span className="pick__num">{pad(i + 1)}</span>
                    <span className="pick__code" data-morph-code={w.slug}>
                      {w.index}
                    </span>
                    <span>{w.lab}</span>
                  </span>
                  <span className="pick__title" data-morph={w.slug}>
                    {w.title}
                  </span>
                  <span className="pick__line">{line}</span>
                  <span className="pick__stat">
                    <span className="pick__value">{stat.value}</span>
                    <span className="pick__label">{stat.label}</span>
                  </span>
                  <span className="pick__more">
                    Read the case study
                    <Arrow />
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
