// A section of a page: its name, then whatever hangs from the page's grid
// (a narrow margin column for dates and labels, and a wide one for the rest).
export default function Section({ id, title, children }) {
  return (
    <section id={id} className="sec" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className={`sec__title ${title.length > 16 ? "is-long" : ""}`}>{title}</h2>
      {children}
    </section>
  );
}
