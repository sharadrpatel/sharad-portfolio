import { CASE_STUDIES, RESEARCH } from "../data/work.js";
import { Link } from "../lib/router.jsx";
import { OutLinks, Rich } from "../components/ui.jsx";
import { WorkFigure } from "../components/figures.jsx";
import Section from "../components/Section.jsx";
import SpecTable from "../components/SpecTable.jsx";

// What was done, in order, each step with a run-in heading as in a paper.
function Steps({ items }) {
  return (
    <ol className="steps">
      {items.map((a) => (
        <li key={a.label}>
          <h3>{a.label}.</h3>{" "}
          <p>
            <Rich text={a.text} />
          </p>
        </li>
      ))}
    </ol>
  );
}

export default function CaseStudy({ work: w }) {
  const isResearch = RESEARCH.includes(w);
  const backHref = isResearch ? `/#research-${w.slug}` : `/#project-${w.slug}`;
  const next = CASE_STUDIES[(CASE_STUDIES.indexOf(w) + 1) % CASE_STUDIES.length];
  let fig = 0;

  return (
    <article className="case" aria-labelledby="case-title">
      <header className="col page-head">
        <p className="page-head__back">
          <Link to={backHref}>{isResearch ? "Research" : "Projects"}</Link>
        </p>
        <h1 id="case-title" className="page-head__title" data-case-title>{w.title}</h1>
        <ul className="page-head__facts">
          <li>{w.lab}, {w.org}</li>
          <li>{[w.role, w.period].filter(Boolean).join(", ")}</li>
          {w.badge && <li>{w.badge}</li>}
        </ul>
        {w.links && <OutLinks links={w.links} />}
        <p className="page-head__abstract">{w.summary}</p>
      </header>

      {w.figure && (
        <div className="col case__lead">
          <WorkFigure name={w.figure} n={++fig} wide />
        </div>
      )}

      {(w.question || w.problem) && (
        <Section id="problem" title={w.question ? "Question" : "Problem"}>
          {w.question && <p className="case__question">{w.question}</p>}
          {w.problem && (
            <p>
              <Rich text={w.problem} />
            </p>
          )}
        </Section>
      )}

      {w.subprojects?.map((sp) => (
        <Section key={sp.id} id={sp.id} title={sp.title}>
          <p className="case__question">{sp.question}</p>
          <p>{sp.background}</p>
          <Steps items={sp.approach} />
          {sp.finding && (
            <div className="steps">
              <h3>Early results.</h3> <p>{sp.finding}</p>
            </div>
          )}
          <p className="case__note">{sp.status}</p>
          <p className="case__note">Tools: {sp.tools.join(", ")}</p>
        </Section>
      ))}

      {w.approach && (
        <Section id="approach" title="Approach">
          <Steps items={w.approach} />
          {[].concat(w.secondaryFigure ?? []).map((name) => (
            <WorkFigure key={name} name={name} n={++fig} wide />
          ))}
        </Section>
      )}

      {w.specs && (
        <Section id="specifications" title="Specifications">
          <p>
            {w.specsIntro ??
              "A few of the user needs from our design traceability matrix. Each one has a marginal and an ideal target."}
          </p>
          <SpecTable specs={w.specs} caption="Selected target specifications" basisLabel={w.specsBasisLabel} />
        </Section>
      )}

      {w.outcomes && (
        <Section id="outcomes" title="Outcomes">
          <dl className="outcomes">
            {w.outcomes.map((o) => (
              <div key={o.label}>
                <dt>
                  {o.value && <span className="outcomes__value">{o.value}</span>}
                  <span>{o.label}</span>
                </dt>
                <dd>{o.text}</dd>
              </div>
            ))}
          </dl>
          {!w.outcomes.some((o) => o.value) && (
            <p className="case__note">
              This project is still going, so these are what the work is set up to answer rather than final results.
            </p>
          )}
        </Section>
      )}

      {w.contributions && (
        <Section id="contribution" title="My part">
          <ul className="plain-list">
            {w.contributions.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </Section>
      )}

      {!w.subprojects && (
        <Section id="tools" title="Tools">
          <p>{w.tools.join(", ")}</p>
        </Section>
      )}

      <nav className="sec col next" aria-label="More work">
        <p>Next</p>
        <p className="next__title">
          <Link to={`/work/${next.slug}`} data-morph={next.slug}>{next.title}</Link>
        </p>
      </nav>
    </article>
  );
}
