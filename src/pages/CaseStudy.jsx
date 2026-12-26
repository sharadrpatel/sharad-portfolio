import { CASE_STUDIES, RESEARCH } from "../data/work.js";
import { Link } from "../lib/router.jsx";
import { OutLinks, Rich } from "../components/ui.jsx";
import { WorkFigure } from "../components/figures.jsx";
import Section from "../components/Section.jsx";
import SpecTable from "../components/SpecTable.jsx";

// What was done, in order, each step under its own small heading.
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
  // Unfinished work with no numbers to report lists its goals instead of outcomes
  const goalsOnly = /present/i.test(w.period) && !w.outcomes?.some((o) => o.value);
  let fig = 0;

  return (
    <article className="case" aria-labelledby="case-title">
      <header className="page-head on-band" data-band-head>
        <p className="page-head__back label">
          <Link to={backHref}>{isResearch ? "Research" : "Projects"}</Link>
        </p>
        <h1 id="case-title" className="page-head__title" data-case-title>{w.title}</h1>
        <div className="page-head__body">
          <dl className="page-head__facts">
            <div><dt className="label">Where</dt><dd>{w.lab}, {w.org}</dd></div>
            <div><dt className="label">Role</dt><dd>{w.role}</dd></div>
            {w.period && <div><dt className="label">When</dt><dd>{w.period}</dd></div>}
            {w.badge && <div><dt className="label">Result</dt><dd>{w.badge}</dd></div>}
          </dl>
          <div className="page-head__abstract">
            <p>{w.summary}</p>
            {w.links && <OutLinks links={w.links} />}
          </div>
        </div>
      </header>

      {w.figure && (
        <div className="case__lead">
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
              <h3>Early results</h3>
              <p>{sp.finding}</p>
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
              "Selected targets from our traceability matrix."}
          </p>
          <SpecTable specs={w.specs} caption="Selected target specifications" basisLabel={w.specsBasisLabel} />
        </Section>
      )}

      {w.outcomes && (
        <Section id="outcomes" title={goalsOnly ? "Goals" : "Outcomes"}>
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
          {goalsOnly && (
            <p className="case__note">
              This work is still going, so there are no final results yet.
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

      <nav className="sec next on-wash" aria-label="More work">
        <p className="label">Next</p>
        <p className="next__title">
          <Link to={`/work/${next.slug}`} data-morph={next.slug}>{next.title}</Link>
        </p>
      </nav>
    </article>
  );
}
