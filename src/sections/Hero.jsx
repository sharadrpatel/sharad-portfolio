import { PROFILE } from "../data/profile.js";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <h1 id="hero-title" className="hero__name">{PROFILE.name}</h1>
      <p className="hero__lead">{PROFILE.lead}</p>
    </section>
  );
}
