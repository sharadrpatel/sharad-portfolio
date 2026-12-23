import { RESEARCH } from "../data/work.js";
import { shortPeriod } from "../components/ui.jsx";
import { WorkFigure } from "../components/figures.jsx";
import Section from "../components/Section.jsx";
import Card from "../components/Card.jsx";

// Studies with a case study link to it; the others open in a sheet, with
// their full summary and figure.
export default function Research() {
  return (
    <Section id="research" title="Research">
      <ul className="cards cards--two">
        {RESEARCH.map((w, i) => (
          <Card
            key={w.slug}
            id={`research-${w.slug}`}
            art={w.slug}
            wide={i === 0}
            slug={w.caseStudy ? w.slug : null}
            title={w.title}
            line={w.line}
            where={w.lab}
            when={shortPeriod(w.period)}
          >
            <p>{w.summary}</p>
            {w.status && <p>{w.status}</p>}
            {w.figure && <WorkFigure name={w.figure} />}
          </Card>
        ))}
      </ul>
    </Section>
  );
}
