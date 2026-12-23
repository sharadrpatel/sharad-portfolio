// The one layout the whole site uses: an italic name, centred, over the column.
export default function Section({ id, title, children }) {
  return (
    <section id={id} className="sec col" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="sec__title">{title}</h2>
      {children}
    </section>
  );
}
