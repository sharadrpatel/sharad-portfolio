import { EXPERIENCE } from "../data/experience.js";
import Section from "../components/Section.jsx";
import Fold from "../components/Fold.jsx";

// Each kind of work named in the margin, with its roles beside it.
export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      {EXPERIENCE.map(({ group, roles }) => (
        <div key={group} className="roles">
          <h3 className="roles__group">{group}</h3>
          <ul className="folds">
            {roles.map((r) => (
              <Fold key={r.where} title={r.role} note={r.where} when={r.period} heading="h4">
                <p>{r.text}</p>
              </Fold>
            ))}
          </ul>
        </div>
      ))}
    </Section>
  );
}
