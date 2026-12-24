import { EDUCATION } from "../data/profile.js";
import Section from "../components/Section.jsx";

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="about">
        <div className="about__text">
          <p className="about__lead">
            I am interested in how the body works as a mechanical and biological system, and in using models to
            answer questions that are hard to test directly.
          </p>
          <p>
            Alongside research, I work as a nursing assistant on a medical-surgical unit and teach human physiology
            labs. I also captain the surgical research team at Dream Team Engineering, where I lead a study of a
            training simulator for infant caudal blocks.
          </p>
          <p>
            I will graduate from the {EDUCATION.school} in {EDUCATION.graduation} with a{" "}
            {EDUCATION.degree.replace("B.S. ", "B.S. in ")} and a minor in Mathematics. My GPA is {EDUCATION.gpa}. I
            hope to build a career that combines clinical medicine with computational research.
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
