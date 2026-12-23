// A homepage or case-study section. `reading` keeps it to the text column;
// otherwise it uses the full width of the page's shell.
export default function Section({ id, title, reading = false, className = "", children }) {
  return (
    <section id={id} className={`sec ${reading ? "col" : "shell"} ${className}`} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="sec__title">{title}</h2>
      {children}
    </section>
  );
}
