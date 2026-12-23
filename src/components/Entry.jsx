import { Link } from "../lib/router.jsx";
import { useFold } from "./Fold.jsx";

// A piece of work: the years in the margin, its title and where it was done,
// and one sentence beside them. With a `slug` the title links to its case
// study; without one it opens the children in place.
export default function Entry({ id, slug, title, line, where, when, children }) {
  const { button, panel } = useFold();
  return (
    <li id={id} className="entry">
      <div className="entry__head">
        <h3 className="entry__title">
          {slug ? (
            <Link to={`/work/${slug}`} data-morph={slug}>{title}</Link>
          ) : (
            <button {...button}>{title}</button>
          )}
        </h3>
        <p className="entry__where">{where}</p>
      </div>
      <p className="entry__when label">{when}</p>
      <p className="entry__line">{line}</p>
      {!slug && panel(children)}
    </li>
  );
}
