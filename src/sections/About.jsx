import { EDUCATION } from "../data/profile.js";
import Section from "../components/Section.jsx";

export default function About() {
  return (
    <Section id="about" title="About" quiet>
      <div className="about">
        <img
          className="about__portrait"
          src="/headshot.jpg"
          alt="Portrait of Sharad Patel in a suit, in front of the University of Florida College of Medicine."
          width="676"
          height="733"
          loading="lazy"
        />
        <p className="about__lead">
          I&rsquo;m interested in how the body works, both as a machine and as a living system. A lot of
          what I want to know is hard to test directly, so I build models to get at it.
        </p>
        <div className="about__text">
          <p>
            I graduate in {EDUCATION.graduation} with a minor in Mathematics and a {EDUCATION.gpa} GPA. After that, I
            hope to build a career that combines clinical medicine with computational research.
          </p>
        </div>
      </div>
    </Section>
  );
}
