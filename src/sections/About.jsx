import { EDUCATION } from "../data/profile.js";
import Section from "../components/Section.jsx";

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="about">
        <div className="about__text">
          <p>
            What I like most is turning a question about how the body works into a model and then finding out whether
            real data agrees with it.
          </p>
          <p>
            Outside the lab, I work as a CNA on a medical-surgical unit and TA a human physiology lab. I rewrote that
            lab's curriculum this summer and fall. I also captain Dream Team Engineering's surgical research team,
            where I'm running a study on an infant caudal block simulator.
          </p>
          <p>Long term, I'd like a career that mixes clinical medicine with computational research.</p>
        </div>
        <div className="about__card panel-wash">
          <h3>{EDUCATION.school}</h3>
          <dl>
            <div><dt>Degree</dt><dd>{EDUCATION.degree}</dd></div>
            <div><dt>Minor</dt><dd>{EDUCATION.minor.replace("Minor in ", "")}</dd></div>
            <div><dt>Graduating</dt><dd>{EDUCATION.graduation}</dd></div>
            <div><dt>GPA</dt><dd>{EDUCATION.gpa}</dd></div>
          </dl>
        </div>
      </div>
    </Section>
  );
}
