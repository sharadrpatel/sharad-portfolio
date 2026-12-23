import { CLINICAL, TEACHING, LEADERSHIP } from "../data/experience.js";
import { shortPeriod } from "../components/ui.jsx";
import Section from "../components/Section.jsx";
import Fold from "../components/Fold.jsx";

const ROLES = [
  { title: CLINICAL.role, note: CLINICAL.place, period: CLINICAL.period, text: CLINICAL.summary },
  ...TEACHING.map((t) => ({ title: t.course, note: t.role, period: t.period, text: t.text })),
  ...LEADERSHIP.map((l) => ({ title: l.role, note: l.org, period: l.period, text: l.text })),
];

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ul className="folds">
        {ROLES.map((r) => (
          <Fold key={r.title + r.note} title={r.title} note={r.note} when={shortPeriod(r.period)}>
            <p>{r.text}</p>
          </Fold>
        ))}
      </ul>
    </Section>
  );
}
