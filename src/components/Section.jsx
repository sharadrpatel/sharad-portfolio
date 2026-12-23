// The one layout the whole site uses: a quiet name in the left column, which
// holds still while the content on the right scrolls by.
export default function Section({ id, title, children, className = "" }) {
  return (
    <section id={id} className={`sec ${className}`} aria-labelledby={`${id}-title`}>
      <div className="wrap row">
        <h2 id={`${id}-title`} className="row__name">{title}</h2>
        <div className="row__body">{children}</div>
      </div>
    </section>
  );
}
