import { Link } from "../lib/router.jsx";
import { useFold } from "./Fold.jsx";

// A piece of work given room: a large title, one sentence, and where and when
// at the side. With a `slug` the title links to its case study; without one it
// opens the children in place.
export default function Entry({ id, slug, title, line, where, when, children }) {
  const { button, panel } = useFold();
  return (
    <li id={id} className="entry">
      <h3 className="entry__title">
        {slug ? (
          <Link to={`/work/${slug}`} data-morph={slug}>{title}</Link>
        ) : (
          <button {...button}>{title}</button>
        )}
      </h3>
      <p className="entry__line">{line}</p>
      <p className="entry__meta">
        <span>{where}</span>
        {when && <span>{when}</span>}
      </p>
      {!slug && <div className="entry__panel">{panel(children)}</div>}
    </li>
  );
}
