import { Link } from "../lib/router.jsx";
import { useFold } from "./Fold.jsx";

// A piece of work as a full-width row: its title, where and when, and one
// sentence beside them. With a `slug` the row links to its case study;
// without one it opens the children in place.
export default function Entry({ id, slug, title, line, where, when, children }) {
  const { button, panel } = useFold();
  return (
    <li id={id} className="entry">
      <div className="entry__row">
        <div className="entry__head">
          <h3 className="entry__title">
            {slug ? (
              <Link to={`/work/${slug}`} data-morph={slug}>{title}</Link>
            ) : (
              <button {...button}>{title}</button>
            )}
          </h3>
          <p className="entry__where">{[where, when].filter(Boolean).join(", ")}</p>
        </div>
        <p className="entry__line">{line}</p>
      </div>
      {!slug && panel(children)}
    </li>
  );
}
