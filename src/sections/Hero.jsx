import { PROFILE } from "../data/profile.js";

// The name set as wide as the page, and under it what the person does.
export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <h1 id="hero-title" className="hero__name">{PROFILE.name}</h1>
      <div className="hero__foot">
        <ul className="hero__links label">
          <li><a href={`mailto:${PROFILE.email}`}>Email</a></li>
          <li><a href={PROFILE.linkedin} target="_blank" rel="noopener">LinkedIn</a></li>
          <li><a href={PROFILE.github} target="_blank" rel="noopener">GitHub</a></li>
        </ul>
        <p className="hero__lead">{PROFILE.lead}</p>
      </div>
    </section>
  );
}
