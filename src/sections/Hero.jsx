import { PROFILE } from "../data/profile.js";
import { Link } from "../lib/router.jsx";

export default function Hero() {
  return (
    <section className="hero panel-wash" aria-labelledby="hero-title">
      <div className="shell hero__grid">
        <div className="hero__text">
          <h1 id="hero-title" className="hero__name">{PROFILE.name}</h1>
          <p className="hero__lead">{PROFILE.lead}</p>
          <div className="hero__actions">
            <Link to="/#research" className="btn">See my research</Link>
            <a href={PROFILE.cv} className="btn btn--quiet" target="_blank" rel="noopener">
              Open my CV<span className="visually-hidden"> (PDF, opens in a new tab)</span>
            </a>
          </div>
        </div>
        <img
          className="hero__portrait"
          src="/headshot.jpg"
          alt="Portrait of Sharad Patel in a suit, in front of the University of Florida College of Medicine."
          width="676"
          height="733"
          decoding="async"
        />
      </div>
    </section>
  );
}
