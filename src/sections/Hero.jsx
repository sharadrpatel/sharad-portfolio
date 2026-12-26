import { PROFILE } from "../data/profile.js";
import Hand from "../components/Hand.jsx";

// The name beside the bones of a hand, drawn like the opening screen's helix.
// The thumb is the joint I model. On phones the hand comes first.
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
      <Hand />
    </section>
  );
}
