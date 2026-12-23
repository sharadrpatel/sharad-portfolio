import { CLINICAL, TEACHING, LEADERSHIP } from "../data/experience.js";
import { shortPeriod } from "../components/ui.jsx";
import Section from "../components/Section.jsx";
import Fold from "../components/Fold.jsx";

const GROUPS = [
  { name: "Clinical", roles: [{ title: CLINICAL.role, note: CLINICAL.place, period: CLINICAL.period, text: CLINICAL.summary }] },
  { name: "Teaching", roles: TEACHING.map((t) => ({ title: t.course, note: t.role, period: t.period, text: t.text })) },
  { name: "Leadership", roles: LEADERSHIP.map((l) => ({ title: l.role, note: l.org, period: l.period, text: l.text })) },
];

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="groups">
        {GROUPS.map((g) => (
          <div key={g.name} className="group">
            <h3 className="group__name">{g.name}</h3>
            <ul className="folds">
              {g.roles.map((r) => (
                <Fold key={r.title + r.note} as="h4" title={r.title} note={r.note} when={shortPeriod(r.period)}>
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
