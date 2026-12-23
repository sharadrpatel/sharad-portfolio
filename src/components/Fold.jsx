import { useId, useState } from "react";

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

// One line in a list: when, what it is, and where. Opens to the detail.
export default function Fold({ id, title, note, when, slug, defaultOpen, children }) {
  const { button, panel } = useFold(defaultOpen);
  return (
    <li id={id} className="fold">
      <h3 className="fold__head">
        <button {...button} className="fold__button">
          <span className="fold__when label">{when}</span>
          <span className="fold__name">
            <span className="fold__title" data-morph={slug}>{title}</span>
            {note && <span className="fold__note">{note}</span>}
          </span>
        </button>
      </h3>
      {panel(children)}
    </li>
  );
}
