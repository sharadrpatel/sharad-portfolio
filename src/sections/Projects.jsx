import { DESIGN, MODELING_FEATURES, WETLAB_FEATURES, MODELING_FEATURE, SCUDEM_FEATURE } from "../data/work.js";
import { PROJECTS } from "../data/projects.js";
import { Link } from "../lib/router.jsx";
import { OutLinks, shortPeriod } from "../components/ui.jsx";
import { FigureArt } from "../components/figures.jsx";
import Section from "../components/Section.jsx";
import Card from "../components/Card.jsx";
import Fold from "../components/Fold.jsx";

// The few worth opening first, each with one sentence that ends on its result.
// Everything else is in the list below them.
const PICKS = [
  {
    w: MODELING_FEATURE,
    line: "A coronary healing model, adapted to leg stents. Fit only to normally sized stents in pigs, it predicted 69% regrowth in oversized ones. The measured value was 64%.",
  },
  {
    w: DESIGN.find((w) => w.slug === "distal-biceps-repair"),
    line: "Senior design for CONMED: a tendon repair whose drill bit stops itself at the far side of the bone, before it can plunge toward the nerve.",
  },
  {
    w: SCUDEM_FEATURE,
    line: "What happens when many AI models train on the same shared data. It won Outstanding, the highest award at SCUDEM 2025, and the follow-up paper is under review.",
  },
].filter((p) => p.w);

const picked = new Set(PICKS.map((p) => p.w));
const MORE = [...MODELING_FEATURES, ...DESIGN, ...WETLAB_FEATURES].filter((w) => !picked.has(w));

// A project named in the URL (e.g. arriving back from its case study) starts open.
function keyFromHash() {
  if (typeof window === "undefined") return null;
  return decodeURIComponent(window.location.hash).replace(/^#project-/, "");
}

export default function Projects() {
  const target = keyFromHash();
  return (
    <Section id="projects" title="Projects">
      <ul className="cards cards--three">
        {PICKS.map(({ w, line }) => (
          <Card
            key={w.slug}
            id={`project-${w.slug}`}
            art={w.slug}
            slug={w.slug}
            title={w.title}
            line={line}
            badge={w.badge}
            where={w.lab}
            when={shortPeriod(w.period)}
          />
        ))}
      </ul>

      <ul className="folds folds--after">
        {MORE.map((w) => (
          <Fold
            key={w.slug}
            id={`project-${w.slug}`}
            slug={w.caseStudy ? w.slug : undefined}
            title={w.title}
            art={w.slug}
            badge={w.badge}
            when={shortPeriod(w.period)}
            defaultOpen={target === w.slug}
          >
            {(seen) => (
              <>
                {seen && w.figure && (
                  <div className="panel__figure">
                    <FigureArt name={w.figure} />
                  </div>
                )}
                <p className="panel__where">{[w.lab, shortPeriod(w.period)].filter(Boolean).join(", ")}</p>
                <p>{w.summary ?? w.question ?? w.problem}</p>
                {!w.caseStudy && w.method && <p>{w.method}</p>}
                {!w.caseStudy && w.contribution && <p>{w.contribution}</p>}
                {w.caseStudy && (
                  <p>
                    <Link to={`/work/${w.slug}`} className="btn btn--small">
                      Read the case study<span className="visually-hidden">: {w.title}</span>
                    </Link>
                  </p>
                )}
                {!w.caseStudy && w.links && <OutLinks links={w.links} />}
              </>
            )}
          </Fold>
        ))}
        {PROJECTS.map((p) => (
          <Fold key={p.id} id={`project-${p.id}`} art={p.id} title={p.title} defaultOpen={target === p.id}>
            <p className="panel__where">{p.context}</p>
            <p>{p.problem}</p>
            <p>{p.method}</p>
            <p>{p.outcome}</p>
            {p.link && <OutLinks links={[p.link]} />}
          </Fold>
        ))}
      </ul>
    </Section>
  );
}
