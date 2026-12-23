import { PUBLICATIONS, SELF } from "../data/publications.js";
import Section from "../components/Section.jsx";

function isUpcoming(ym) {
  const now = new Date();
  return ym > `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

function where(p) {
  if (p.status) return `${p.type}, ${p.status.toLowerCase()}`;
  return `${isUpcoming(p.date) ? "Upcoming " + p.type.toLowerCase() : p.type}, ${p.venue}`;
}

export default function Publications() {
  return (
    <Section id="publications" title="Publications">
      <ul className="pubs">
        {PUBLICATIONS.map((p, i) => (
          <li key={p.title} className="pub">
            <time
              className={`pub__year label ${p.date.slice(0, 4) === PUBLICATIONS[i - 1]?.date.slice(0, 4) ? "is-repeat" : ""}`}
              dateTime={p.date}
            >
              {p.date.slice(0, 4)}
            </time>
            <h3 className="pub__title">
              {p.href ? (
                <a href={p.href} target="_blank" rel="noopener">
                  {p.title}
                  <span className="visually-hidden"> (PDF, opens in a new tab)</span>
                </a>
              ) : (
                p.title
              )}
            </h3>
            <p className="pub__authors">
              {p.authors.map((a, i) => (
                <span key={a}>
                  {a === SELF ? <strong>{a}</strong> : a}
                  {i < p.authors.length - 1 && ", "}
                </span>
              ))}
            </p>
            <p className="pub__venue">{where(p)}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
