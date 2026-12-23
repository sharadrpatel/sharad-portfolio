import { CASE_STUDIES, RESEARCH } from "../data/work.js";
import { Link } from "../lib/router.jsx";
import { OutLinks, Rich } from "../components/ui.jsx";
import { WorkFigure } from "../components/figures.jsx";
import Section from "../components/Section.jsx";
import SpecTable from "../components/SpecTable.jsx";

// Named steps: what was done, in order, each with a short heading.
function Steps({ items }) {
  return (
    <ol className="steps">
      {items.map((a) => (
        <li key={a.label}>
          <h3>{a.label}</h3>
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
      <header className="wrap row page-head">
        <p className="row__name">
          <Link to={backHref}>{isResearch ? "Research" : "Projects"}</Link>
        </p>
        <div className="row__body">
          <h1 id="case-title" className="page-head__title" data-case-title>{w.title}</h1>
          <p className="case__summary">{w.summary}</p>
          <dl className="facts">
            <div>
              <dt>Where</dt>
              <dd>{w.lab}, {w.org}</dd>
            </div>
            {w.period && (
              <div>
                <dt>When</dt>
                <dd>{w.period}</dd>
              </div>
            )}
            <div>
              <dt>Role</dt>
              <dd>{w.role}</dd>
            </div>
            {w.badge && (
              <div>
                <dt>Recognition</dt>
                <dd>{w.badge}</dd>
              </div>
            )}
          </dl>
          {w.links && <OutLinks links={w.links} />}
        </div>
      </header>

      {w.figure && (
        <div className="wrap row case__lead">
          <div className="row__body">
            <WorkFigure name={w.figure} n={++fig} wide />
          </div>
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
            <>
              <h3>Early results</h3>
              <p>{sp.finding}</p>
            </>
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

      <nav className="sec next" aria-label="More work">
        <div className="wrap row">
          <p className="row__name">Next</p>
          <p className="row__body">
            <Link to={`/work/${next.slug}`} data-morph={next.slug}>{next.title}</Link>
          </p>
        </div>
      </nav>
    </article>
  );
}
