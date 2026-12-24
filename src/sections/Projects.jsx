import { DESIGN, MODELING_FEATURES, WETLAB_FEATURES, MODELING_FEATURE, SCUDEM_FEATURE } from "../data/work.js";
import { PROJECTS } from "../data/projects.js";
import { Link } from "../lib/router.jsx";
import { OutLinks, shortPeriod } from "../components/ui.jsx";
import { FigureArt } from "../components/figures.jsx";
import Section from "../components/Section.jsx";
import Entry from "../components/Entry.jsx";
import Fold from "../components/Fold.jsx";

// The few worth opening first, each with one sentence that ends on its result.
// Everything else is in the list below them.
const PICKS = [
  {
    w: MODELING_FEATURE,
    line: "A model of how arteries renarrow around leg stents. Calibrated on normally sized stents, it predicted 69% narrowing in oversized ones, against 64% measured in pigs.",
  },
  {
    w: DESIGN.find((w) => w.slug === "distal-biceps-repair"),
    line: "A tendon repair designed around a drill bit that stops as it breaks through the bone, to protect the nerve behind it.",
  },
  {
    w: SCUDEM_FEATURE,
    line: "A study of how AI models degrade when they train on each other's output. It received the top award at SCUDEM 2025, and a follow-up paper is under review.",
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
      <ul className="entries">
        {PICKS.map(({ w, line }) => (
          <Entry
            key={w.slug}
            id={`project-${w.slug}`}
            slug={w.slug}
            title={w.title}
            line={line}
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
            note={w.badge}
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
                <p className="panel__where">{w.lab}</p>
                <p>{w.summary}</p>
                {w.caseStudy && (
                  <p>
                    <Link to={`/work/${w.slug}`}>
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
          <Fold key={p.id} id={`project-${p.id}`} title={p.title} defaultOpen={target === p.id}>
            <p className="panel__where">{p.context}</p>
            <p>{p.text}</p>
            {p.link && <OutLinks links={[p.link]} />}
          </Fold>
        ))}
      </ul>
    </Section>
  );
}
