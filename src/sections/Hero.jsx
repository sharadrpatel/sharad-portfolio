import { PROFILE, EDUCATION } from "../data/profile.js";
import { Link } from "../lib/router.jsx";
import Attractor from "../components/Attractor.jsx";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero__grid">
        <div className="hero__text">
          <h1 id="hero-title" className="hero__name">{PROFILE.name}</h1>
          <p className="hero__lead">{PROFILE.lead}</p>
          <p className="hero__facts">
            {EDUCATION.degree} with a {EDUCATION.minor.toLowerCase().replace("mathematics", "Mathematics")},{" "}
            {EDUCATION.school}. Graduating {EDUCATION.graduation}, GPA {EDUCATION.gpa}.
          </p>
        </div>
        <figure className="hero__figure">
          <Attractor />
          <figcaption>
            A chaotic oscillator, computed on this page. Scroll to move it through time, or see{" "}
            <Link to="/work/duffing-oscillator">the one my team is building</Link>.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
