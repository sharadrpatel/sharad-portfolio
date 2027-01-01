import { DESIGN, MODELING_FEATURES, WETLAB_FEATURES, MODELING_FEATURE, SCUDEM_FEATURE } from "../data/work.js";
import { PROJECTS } from "../data/projects.js";
import { Link } from "../lib/router.jsx";
import { OutLinks, shortPeriod } from "../components/ui.jsx";
import { FigureArt } from "../components/figures.jsx";
import Section from "../components/Section.jsx";
import Fold from "../components/Fold.jsx";

// The few worth opening first, side by side, each with a sentence that ends on
// its result. Everything else is in the list below them.
const PICKS = [
  {
    w: MODELING_FEATURE,
    line: "A model of how arteries narrow again around leg stents. We calibrated it on normally sized stents, and it predicted 69% narrowing in oversized ones. The measured figure in pigs was 64%.",
  },
  {
    w: DESIGN.find((w) => w.slug === "distal-biceps-repair"),
    line: "A tendon repair built around a drill bit that stops as it breaks through the bone, to protect the nerve behind it.",
  },
  {
    w: SCUDEM_FEATURE,
    line: "What happens to AI models when they train on each other's output. Our entry got the top award at SCUDEM 2025, and our follow-up paper is under review.",
  },
].filter((p) => p.w);

// Everything else, grouped by subject. An entry is the slug of a case study in
// work.js or the id of a project in projects.js, in the order it is shown.
const GROUPS = [
  {
    title: "Biomedical",
    keys: ["early-vo2max", "movement-mortality", "rare-beats", "collagen-fibroblasts", "pediatric-crutch", "prosthetic-hand"],
  },
  {
    title: "Mathematical modeling",
    keys: ["canopy-foraging", "duffing-oscillator", "smartphone-battery", "seatrout"],
  },
  {
    title: "Sports and data",
    keys: ["ufc-elo", "court-replay", "f1-2026", "pass-value-360", "paperedge", "shot-dna", "air-time", "review-bias"],
  },
  {
    title: "Software",
    keys: ["pocket-inference", "cfr-poker", "neural-network", "connections"],
  },
];

const ALL = [...MODELING_FEATURES, ...DESIGN, ...WETLAB_FEATURES, ...PROJECTS];
const find = (key) => ALL.find((w) => (w.slug ?? w.id) === key);

function links({ repo, links: more = [] }) {
  return repo ? [{ label: "Code on GitHub", href: repo }, ...more] : more;
}

function Row({ w, target }) {
  if (!w.slug) {
    return (
      <Fold
        id={`project-${w.id}`}
        title={w.title}
        when={shortPeriod(w.period)}
        heading="h4"
        defaultOpen={target === w.id}
      >
        {(seen) => (
          <>
            {seen && w.figure && (
              <div className="panel__figure">
                <FigureArt name={w.figure} />
              </div>
            )}
            <p className="panel__where">{w.context}</p>
            <p>{w.text}</p>
            {seen && w.credit && (
              <p className="panel__credit">
                {w.credit.text}
                {w.credit.logo && <img {...w.credit.logo} loading="lazy" decoding="async" />}
              </p>
            )}
            {links(w).length > 0 && <OutLinks links={links(w)} />}
          </>
        )}
      </Fold>
    );
  }
  return (
    <Fold
      id={`project-${w.slug}`}
      slug={w.caseStudy ? w.slug : undefined}
      title={w.title}
      note={w.badge}
      when={shortPeriod(w.period)}
      heading="h4"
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
  );
}

// A project named in the URL (e.g. arriving back from its case study) starts open.
function keyFromHash() {
  if (typeof window === "undefined") return null;
  return decodeURIComponent(window.location.hash).replace(/^#project-/, "");
}

export default function Projects() {
  const target = keyFromHash();
  return (
    <Section id="projects" title="Projects" tone="band">
      <ul className="picks">
        {PICKS.map(({ w, line }) => (
          <li key={w.slug} id={`project-${w.slug}`} className="pick">
            <h3 className="pick__title">
              <Link to={`/work/${w.slug}`} data-morph={w.slug}>{w.title}</Link>
            </h3>
            <p>{line}</p>
            <p className="entry__where">{w.lab}, {shortPeriod(w.period)}</p>
          </li>
        ))}
      </ul>
      <div className="more">
        {GROUPS.map((g) => (
          <div key={g.title}>
            <h3 className="more__group">{g.title}</h3>
            <ul className="folds">
              {g.keys.map((key) => (
                <Row key={key} w={find(key)} target={target} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
