import { PUBLICATIONS, SELF } from "../data/publications.js";
import Section from "../components/Section.jsx";

function isUpcoming(ym) {
  const now = new Date();
  return ym > `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

const YEARS = [...new Set(PUBLICATIONS.map((p) => p.date.slice(0, 4)))];

export default function Publications() {
  return (
    <Section id="publications" title="Publications">
      <div className="groups">
        {YEARS.map((y) => (
          <div key={y} className="group">
            <h3 className="group__name">{y}</h3>
            <ul className="pubs">
              {PUBLICATIONS.filter((p) => p.date.startsWith(y)).map((p) => (
                <li key={p.title} className="pub">
                  <h4 className="pub__title">
                    {p.href ? (
                      <a href={p.href} target="_blank" rel="noopener">
                        {p.title}
                        <span className="visually-hidden"> (PDF, opens in a new tab)</span>
                      </a>
                    ) : (
                      p.title
                    )}
                  </h4>
                  <p className="pub__authors">
                    {p.authors.map((a, i) => (
                      <span key={a}>
                        {a === SELF ? <strong>{a}</strong> : a}
                        {i < p.authors.length - 1 && ", "}
                      </span>
                    ))}
                  </p>
                  <p className="pub__venue">
                    <span className="chip">{isUpcoming(p.date) ? `Upcoming ${p.type.toLowerCase()}` : p.type}</span>
                    {p.status ?? p.venue}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
