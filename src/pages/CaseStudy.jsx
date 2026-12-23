import { CASE_STUDIES, RESEARCH } from "../data/work.js";
import { Link } from "../lib/router.jsx";
import { OutLinks, Rich } from "../components/ui.jsx";
import { WorkFigure } from "../components/figures.jsx";
import Section from "../components/Section.jsx";
import Art, { hasArt } from "../components/Art.jsx";
import Icon from "../components/Icon.jsx";
import SpecTable from "../components/SpecTable.jsx";

// What was done, in order, each step with a run-in heading as in a paper.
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

function Tools({ items }) {
  return (
    <ul className="chips" aria-label="Tools and methods">
      {items.map((t) => (
        <li key={t} className="chip">{t}</li>
      ))}
    </ul>
  );
}

export default function CaseStudy({ work: w }) {
  const isResearch = RESEARCH.includes(w);
  const backHref = isResearch ? `/#research-${w.slug}` : `/#project-${w.slug}`;
  const next = CASE_STUDIES[(CASE_STUDIES.indexOf(w) + 1) % CASE_STUDIES.length];
  let fig = 0;

  return (
    <article className="case" aria-labelledby="case-title">
      <header className="page-head panel-wash">
        <div className={`shell page-head__grid ${hasArt(w.slug) ? "has-art" : ""}`}>
          <div>
            <p className="page-head__back">
              <Link to={backHref}>
                <Icon name="left" />
                {isResearch ? "Research" : "Projects"}
              </Link>
            </p>
            <h1 id="case-title" className="page-head__title" data-case-title>{w.title}</h1>
            {w.badge && <p><span className="chip chip--brick">{w.badge}</span></p>}
          </div>
          <Art name={w.slug} />
          <dl className="page-head__facts">
            <div><dt>Where</dt><dd>{w.lab}, {w.org}</dd></div>
            <div><dt>Role</dt><dd>{w.role}</dd></div>
            {w.period && <div><dt>When</dt><dd>{w.period}</dd></div>}
          </dl>
        </div>
      </header>

      <div className="col case__abstract">
        <p>{w.summary}</p>
        {w.links && <OutLinks links={w.links} />}
      </div>

      {w.figure && (
        <div className="col case__lead">
          <WorkFigure name={w.figure} n={++fig} wide />
        </div>
      )}

      {(w.question || w.problem) && (
        <Section reading id="problem" title={w.question ? "Question" : "Problem"}>
          {w.question && <p className="case__question">{w.question}</p>}
          {w.problem && (
            <p>
              <Rich text={w.problem} />
            </p>
          )}
        </Section>
      )}

      {w.subprojects?.map((sp) => (
        <Section reading key={sp.id} id={sp.id} title={sp.title}>
          <p className="case__question">{sp.question}</p>
          <p>{sp.background}</p>
          <Steps items={sp.approach} />
          {sp.finding && (
            <div className="steps">
              <div>
                <h3>Early results</h3>
                <p>{sp.finding}</p>
              </div>
            </div>
          )}
          <p className="case__note">{sp.status}</p>
          <Tools items={sp.tools} />
        </Section>
      ))}

      {w.approach && (
        <Section reading id="approach" title="Approach">
          <Steps items={w.approach} />
          {[].concat(w.secondaryFigure ?? []).map((name) => (
            <WorkFigure key={name} name={name} n={++fig} wide />
          ))}
        </Section>
      )}

      {w.specs && (
        <Section reading id="specifications" title="Specifications">
          <p>
            {w.specsIntro ??
              "A few of the user needs from our design traceability matrix. Each one has a marginal and an ideal target."}
          </p>
          <SpecTable specs={w.specs} caption="Selected target specifications" basisLabel={w.specsBasisLabel} />
        </Section>
      )}

      {w.outcomes && (
        <Section reading id="outcomes" title="Outcomes">
          <dl className="outcomes">
            {w.outcomes.map((o) => (
              <div key={o.label} className={o.value ? "has-value" : ""}>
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
        <Section reading id="contribution" title="My part">
          <ul className="plain-list">
            {w.contributions.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </Section>
      )}

      {!w.subprojects && (
        <Section reading id="tools" title="Tools">
          <Tools items={w.tools} />
        </Section>
      )}

      <nav className="sec shell" aria-label="More work">
        <Link to={`/work/${next.slug}`} className="next panel-wash">
          <span className="next__text">
            <span className="next__label">Next project</span>
            <span className="next__title" data-morph={next.slug}>{next.title}</span>
          </span>
          <Art name={next.slug} />
        </Link>
      </nav>
    </article>
  );
}
