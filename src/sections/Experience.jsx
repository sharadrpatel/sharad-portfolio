import { EXPERIENCE } from "../data/experience.js";
import Section from "../components/Section.jsx";
import Fold from "../components/Fold.jsx";

// Each kind of work is a column, and each role in it opens to what it involved.
export default function Experience() {
  return (
    <Section id="experience" title="Experience" tone="wash">
      <div className="roles">
        {EXPERIENCE.map(({ group, roles }) => (
          <div key={group}>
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
      </div>
    </Section>
  );
}
