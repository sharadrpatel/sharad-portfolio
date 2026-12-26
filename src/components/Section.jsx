// Section names that run the full width of the page. Each number is the width
// of the word in ems, as Libre Caslon Display draws it at the tracking in
// site.css, so the type size that fills the page is the page's width over it.
// Measured with canvas measureText; measure again if a name or the face changes.
const FIT = {
  Research: 3.098,
  Projects: 2.727,
  Publications: 4.113,
  Experience: 3.893,
};

// A section of a page: its name, then its content. `tone` gives it a ground of
// its own ("band", "wash" or "end" in site.css). `quiet` keeps the name for
// screen readers only, where the content already says what it is.
export default function Section({ id, title, tone, quiet, children }) {
  const fit = FIT[title];
  const heading = (
    <h2
      id={`${id}-title`}
      className={
        quiet ? "visually-hidden" : fit ? `sec__wide ${/[gjpqy]/.test(title) ? "has-tail" : ""}` : `sec__title ${title.length > 16 ? "is-long" : ""}`
      }
      style={fit && !quiet ? { "--fit": fit } : undefined}
    >
      {title}
    </h2>
  );
  return (
    <section id={id} className={`sec ${tone ? `on-${tone}` : ""}`} aria-labelledby={`${id}-title`}>
      {fit && !quiet ? <div className="fit">{heading}</div> : heading}
      {children}
    </section>
  );
}
