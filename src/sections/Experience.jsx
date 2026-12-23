import { CLINICAL, TEACHING, LEADERSHIP } from "../data/experience.js";
import { SectionHead, Badge } from "../components/ui.jsx";
import Reveal from "../components/Reveal.jsx";
import { useScrub } from "../lib/scroll.js";

// One grammar for every group: period on the left, role and place, then what
// the work involves.
function Entry({ period, role, org, note, highlight, index = 0, children }) {
  return (
    <li className="cv-entry st" style={{ "--si": index }}>
      <p className="cv-entry__period">{period}</p>
      <div className="cv-entry__body">
        <h4 className="cv-entry__role">
          {role}
          {highlight && <Badge>{highlight}</Badge>}
        </h4>
        <p className="cv-entry__org">
          {org}
          {note && <span>, {note.toLowerCase()}</span>}
        </p>
        {children}
      </div>
    </li>
  );
}

function Group({ id, label, note, children }) {
  const rail = useScrub("read", { line: 0.55 });
  return (
    <Reveal as="section" className="cv__group has-st" aria-labelledby={id}>
      <div className="cv__label">
        <h3 id={id} className="label">{label}</h3>
        {note && <p className="cv__count">{note}</p>}
      </div>
      <ol className="cv__entries has-rail" ref={rail}>
        {children}
      </ol>
    </Reveal>
  );
}

export default function Experience() {
  const c = CLINICAL;
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="wrap">
        <SectionHead
          id="experience-title"
          n={4}
          title="Experience"
          dek="Outside of research, I work as a CNA at a hospital, help teach college courses, and do community service."
        />

        <div className="cv">
          <Group id="cv-clinical" label="Clinical" note={`Certified: ${c.credentials.join(", ")}`}>
            <Entry period={c.period} role={c.role} org={c.place} note={c.unit}>
              <p className="cv-entry__text">{c.summary}</p>
            </Entry>
          </Group>

          <Group id="cv-teaching" label="Teaching">
            {TEACHING.map((t, i) => (
              <Entry key={t.course} index={i} period={t.period} role={t.course} org={t.role} note={t.format.replace(" · ", " and ")} highlight={t.highlight}>
                <p className="cv-entry__text">{t.text}</p>
              </Entry>
            ))}
          </Group>

          <Group id="cv-leadership" label="Leadership & service">
            {LEADERSHIP.map((l, i) => (
              <Entry key={l.role + l.org} index={i} period={l.period} role={l.role} org={l.org}>
                <p className="cv-entry__text">{l.text}</p>
              </Entry>
            ))}
          </Group>
        </div>
      </div>
    </section>
  );
}
