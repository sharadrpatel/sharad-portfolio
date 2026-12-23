import { EDUCATION } from "../data/profile.js";
import Section from "../components/Section.jsx";

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="about">
        <div className="about__text">
          <p className="about__lead">
            What I like most is turning a question about how the body works into a model and then finding out whether
            real data agrees with it.
          </p>
          <p>
            Outside the lab, I work as a CNA on a medical-surgical unit and TA a human physiology lab. I rewrote that
            lab's curriculum this summer and fall. I also captain Dream Team Engineering's surgical research team,
            where I'm running a study on an infant caudal block simulator.
          </p>
          <p>Long term, I'd like a career that mixes clinical medicine with computational research.</p>
          <p>
            I'm finishing a {EDUCATION.degree.replace("B.S. ", "B.S. in ")} with a minor in Mathematics at the {EDUCATION.school}, graduating{" "}
            {EDUCATION.graduation}, with a GPA of {EDUCATION.gpa}.
          </p>
        </div>
        <img
          className="about__portrait"
          src="/headshot.jpg"
          alt="Portrait of Sharad Patel in a suit, in front of the University of Florida College of Medicine."
          width="676"
          height="733"
          loading="lazy"
          decoding="async"
        />
      </div>
    </Section>
  );
}
