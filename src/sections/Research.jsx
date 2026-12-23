import { RESEARCH } from "../data/work.js";
import { SectionHead, TextLink, Arrow, Badge } from "../components/ui.jsx";
import { WorkFigure } from "../components/figures.jsx";
import Reveal from "../components/Reveal.jsx";
import { Link } from "../lib/router.jsx";

export function ExternalLinks({ links }) {
  return (
    <ul className="ext-links">
      {links.map((l) => (
        <li key={l.href}>
          <a className="text-link" href={l.href} target="_blank" rel="noopener">
            <span>{l.label}</span>
            <Arrow dir="out" />
          </a>
        </li>
      ))}
    </ul>
  );
}

function PlateMeta({ w }) {
  return (
    <p className="plate__meta">
      <span className="plate__index" data-morph-code={w.caseStudy ? w.slug : undefined}>
        {w.index}
      </span>
      <span>{w.lab}</span>
      {w.period && <span className="plate__period">{w.period}</span>}
    </p>
  );
}

// One study, set as a plate: meta rule, title, question, a short summary and
// the way in. Figures, methods and numbers live on the case study; a study
// without one keeps its figure behind a "Show figure" toggle.
function Study({ w }) {
  return (
    <Reveal as="article" className="plate" id={`research-${w.slug}`} aria-labelledby={`t-${w.slug}`}>
      <PlateMeta w={w} />
      <h3 id={`t-${w.slug}`} className="h3 plate__title">
        {w.caseStudy ? (
          <Link to={`/work/${w.slug}`} className="plate__title-link" data-morph={w.slug}>
            {w.title}
          </Link>
        ) : (
          w.title
        )}
        {w.badge && <Badge>{w.badge}</Badge>}
      </h3>
      {w.question && <p className="plate__question">{w.question}</p>}
      <p className="read plate__summary">{w.summary}</p>

      {w.status && (
        <p className="status">
          <span className="status__dot" aria-hidden="true" />
          {w.status}
        </p>
      )}

      {(w.links || w.caseStudy) && (
        <div className="plate__links">
          {w.caseStudy && (
            <TextLink to={`/work/${w.slug}`}>
              Read the case study
              <span className="visually-hidden">: {w.title}</span>
            </TextLink>
          )}
          {w.links && <ExternalLinks links={w.links} />}
        </div>
      )}

      {!w.caseStudy && w.figure && (
        <details className="plate__more">
          <summary>Show figure</summary>
          <WorkFigure name={w.figure} n={1} />
        </details>
      )}
    </Reveal>
  );
}

export default function Research() {
  return (
    <section id="research" className="section research" aria-labelledby="research-title">
      <div className="wrap">
        <SectionHead
          id="research-title"
          n={1}
          title="Research"
          dek="Most of my research is computational. Right now that means thumb muscles in people with arthritis, how plasticity and dispersal evolve, and lung injury after transplant. I'm also running a study on a simulator for infant caudal blocks."
        />

        <div className="research__plates">
          {RESEARCH.map((w) => (
            <Study key={w.slug} w={w} />
          ))}
        </div>
      </div>
    </section>
  );
}
