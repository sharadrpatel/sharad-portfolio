import { useRef } from "react";
import { Link } from "../lib/router.jsx";
import { holdScroll, releaseScroll } from "../lib/scrolling.js";
import Art from "./Art.jsx";
import Icon from "./Icon.jsx";

// A piece of work as a card: its drawing, title, one sentence, where and when.
// The whole card is the target. With a `slug` it goes to the case study;
// without one it opens its children in a sheet over the page.
export default function Card({ id, art, slug, title, line, where, when, badge, wide, children }) {
  const sheet = useRef(null);
  const open = () => {
    sheet.current.showModal();
    holdScroll();
  };
  return (
    <li id={id} className={`card ${wide ? "card--wide" : ""}`}>
      <div className="card__art">
        <Art name={art} />
      </div>
      <div className="card__text">
        <h3 className="card__title">
          {slug ? (
            <Link to={`/work/${slug}`} data-morph={slug}>{title}</Link>
          ) : (
            <button type="button" aria-haspopup="dialog" onClick={open}>{title}</button>
          )}
        </h3>
        <p className="card__line">{line}</p>
        {badge && <p><span className="chip chip--brick">{badge}</span></p>}
        <div className="card__foot">
          <p className="card__meta">{[where, when].filter(Boolean).join(", ")}</p>
          <span className="card__go">
            <Icon name={slug ? "arrow" : "plus"} />
          </span>
        </div>
      </div>
      {!slug && (
        <dialog
          ref={sheet}
          className="sheet"
          aria-label={title}
          onClose={releaseScroll}
          onClick={(e) => e.target === e.currentTarget && sheet.current.close()}
        >
          <div className="sheet__in">
            <button type="button" className="sheet__close" aria-label="Close" onClick={() => sheet.current.close()}>
              <Icon name="close" />
            </button>
            <div className="sheet__art">
              <Art name={art} />
            </div>
            <h3 className="sheet__title">{title}</h3>
            <p className="card__meta">{[where, when].filter(Boolean).join(", ")}</p>
            {children}
          </div>
        </dialog>
      )}
    </li>
  );
}
