// Small presentational primitives shared across pages.
// Links out to papers and code, each opening in a new tab.
export function OutLinks({ links }) {
  return (
    <ul className="out-links">
      {links.map((l) => (
        <li key={l.href}>
          <a href={l.href} target="_blank" rel="noopener">{l.label}</a>
        </li>
      ))}
    </ul>
  );
}

// Renders *text* as <em>, e.g. for species names in data strings.
export function Rich({ text }) {
  return text.split(/\*([^*]+)\*/).map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part));
}

// "Aug 2024 – Present" → "2024–now"; "Oct 2025" → "2025"; "Aug 2023 – May 2024" → "2023–24".
export function shortPeriod(period) {
  if (!period) return null;
  const years = period.match(/\d{4}/g) ?? [];
  const ongoing = /present/i.test(period);
  if (!years.length) return period;
  if (ongoing) return `${years[0]}–now`;
  if (years.length > 1 && years[0] !== years[1]) return `${years[0]}–${years[1].slice(2)}`;
  return years[0];
}
