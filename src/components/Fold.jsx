import { useId, useState } from "react";
import Art from "./Art.jsx";
import Icon from "./Icon.jsx";

// Shared by everything that opens in place: the button's props and the panel
// it controls. Panel children may be a function, called with whether it has
// been opened yet, so figures are only fetched when asked for.
export function useFold(defaultOpen = false) {
  const uid = useId();
  const [open, setOpen] = useState(defaultOpen);
  const [seen, setSeen] = useState(defaultOpen);
  const button = {
    type: "button",
    id: `${uid}-b`,
    "aria-expanded": open,
    "aria-controls": `${uid}-p`,
    onClick: () => {
      setOpen((o) => !o);
      setSeen(true);
    },
  };
  const panel = (children) => (
    <div
      id={`${uid}-p`}
      className={`panel ${open ? "is-open" : ""}`}
      role="region"
      aria-labelledby={`${uid}-b`}
      inert={open ? undefined : ""}
    >
      <div className="panel__clip">
        <div className="panel__body">{typeof children === "function" ? children(seen) : children}</div>
      </div>
    </div>
  );
  return { button, panel };
}

// One line in a list: what it is, where, when. Opens to the detail.
export default function Fold({ id, as: Heading = "h3", art, title, note, badge, when, slug, defaultOpen, children }) {
  const { button, panel } = useFold(defaultOpen);
  return (
    <li id={id} className={`fold ${art ? "fold--art" : ""}`}>
      <Heading className="fold__head">
        <button {...button} className="fold__button">
          {art && (
            <span className="fold__art">
              <Art name={art} />
            </span>
          )}
          <span className="fold__name">
            <span className="fold__title" data-morph={slug}>{title}</span>
            {note && <span className="fold__note">{note}</span>}
            {badge && <span className="chip chip--brick">{badge}</span>}
          </span>
          <span className="fold__when">{when}</span>
          <Icon name="plus" />
        </button>
      </Heading>
      {panel(children)}
    </li>
  );
}
