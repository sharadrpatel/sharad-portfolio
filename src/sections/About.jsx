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
            Outside of research, I work as a nursing assistant on a medical-surgical unit and teach human physiology
            labs. I&rsquo;m also captain of the surgical research team at Dream Team Engineering, where I lead a study
            of a simulator for learning infant caudal blocks.
          </p>
          <p>
            I graduate from the {EDUCATION.school} in {EDUCATION.graduation} with a{" "}
            {EDUCATION.degree.replace("B.S. ", "B.S. in ")} and a minor in Mathematics. My GPA is {EDUCATION.gpa}.
            After graduating, I hope to build a career that combines clinical medicine with computational research.
          </p>
        </div>
      </div>
    </Section>
  );
}
