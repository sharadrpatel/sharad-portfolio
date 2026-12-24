import { RESEARCH } from "../data/work.js";
import { shortPeriod } from "../components/ui.jsx";
import Section from "../components/Section.jsx";
import Entry from "../components/Entry.jsx";

// Studies with a case study link to it; the others open in place, with their
// full summary.
export default function Research() {
  return (
    <Section id="research" title="Research">
      <ul className="entries">
        {RESEARCH.map((w) => (
          <Entry
            key={w.slug}
            id={`research-${w.slug}`}
            slug={w.caseStudy ? w.slug : null}
            title={w.title}
            line={w.line}
            where={w.lab}
            when={shortPeriod(w.period)}
          >
            <p>{w.summary}</p>
            {w.status && <p>{w.status}</p>}
          </Entry>
        ))}
      </ul>
    </Section>
  );
}
