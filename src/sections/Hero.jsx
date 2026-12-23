import { PROFILE, EDUCATION } from "../data/profile.js";
import { Link } from "../lib/router.jsx";
import { Button, Arrow } from "../components/ui.jsx";
import PhasePortrait from "../components/PhasePortrait.jsx";
import Magnetic from "../components/Magnetic.jsx";
import { useScrub } from "../lib/scroll.js";

const [FIRST, ...REST] = PROFILE.name.split(" ");

// School, degree, graduation and GPA, as one quiet line under the intro
const FACTS = [
  EDUCATION.school,
  `${EDUCATION.degree}, ${EDUCATION.minor.replace(/^Minor in /, "minor in ")}`,
  `Class of ${EDUCATION.graduation.replace(/^\D+/, "")}`,
  `GPA ${EDUCATION.gpa}`,
];

export default function Hero() {
  // As the hero scrolls away, the two halves of the name part.
  const scene = useScrub("exit", { span: 0.9 });
  return (
    <section className="hero" aria-labelledby="hero-title" ref={scene}>
      <div className="wrap">
        <h1 id="hero-title" className="hero__name">
          <span className="hero__name-line">
            <span className="mask-in" style={{ "--i": 0 }}>{FIRST}</span>
          </span>{" "}
          <span className="hero__name-line">
            <span className="mask-in" style={{ "--i": 1 }}>{REST.join(" ")}</span>
          </span>
        </h1>

        <div className="hero__grid">
          <div className="hero__intro load-in" style={{ "--i": 2 }}>
            <p className="hero__lead">{PROFILE.lead}</p>
            <ul className="hero__facts" aria-label="Education">
              {FACTS.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <div className="hero__actions">
              <Magnetic>
                <Button to="/#research" icon="down">Research</Button>
              </Magnetic>
              <Button to={PROFILE.cv} variant="ghost" icon="out" target="_blank" rel="noopener">
                CV<span className="visually-hidden"> (PDF, opens in a new tab)</span>
              </Button>
            </div>
          </div>

          <figure className="hero__figure load-in" style={{ "--i": 3 }}>
            <PhasePortrait />
            <figcaption>
              A forced Duffing oscillator, solved live as you scroll. It's the equation behind our{" "}
              <Link to="/work/duffing-oscillator" className="hero__fig-link">
                tabletop chaos demo
                <Arrow />
              </Link>
              .
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
