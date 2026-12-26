import { PROFILE } from "../data/profile.js";

// The name beside the portrait. The red is the one on the College of Medicine
// doors behind it. On phones the portrait comes first.
export default function Hero() {
  return (
    <section className="hero on-band" aria-labelledby="hero-title" data-band-head>
      <div className="hero__text">
        <h1 id="hero-title" className="hero__name">
          {PROFILE.name.split(" ").map((part, i) => (
            <span key={part}>{i > 0 && " "}{part}</span>
          ))}
        </h1>
        <p className="hero__lead">{PROFILE.lead}</p>
        <ul className="hero__links">
          <li><a href={`mailto:${PROFILE.email}`}>Email</a></li>
          <li><a href={PROFILE.linkedin} target="_blank" rel="noopener">LinkedIn</a></li>
          <li><a href={PROFILE.github} target="_blank" rel="noopener">GitHub</a></li>
        </ul>
      </div>
      <div className="hero__portrait">
        <img
          src="/headshot.jpg"
          alt="Portrait of Sharad Patel in a suit, in front of the University of Florida College of Medicine."
          width="676"
          height="733"
          fetchPriority="high"
        />
      </div>
    </section>
  );
}
