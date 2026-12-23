import { POSTS, formatPostDate } from "../lib/posts.js";
import { BLOG } from "../data/blog.js";
import { Link } from "../lib/router.jsx";

export default function Blog() {
  return (
    <section aria-labelledby="blog-title">
      <header className="page-head">
        <h1 id="blog-title" className="page-head__title">{BLOG.name}</h1>
        <p className="page-head__line">{BLOG.tagline}</p>
      </header>
      <div className="sec">
        {POSTS.length === 0 ? (
          <p className="blog__empty">Nothing posted yet. I'm working on the first one.</p>
        ) : (
          <ul className="entries">
            {POSTS.map((p) => (
              <li key={p.slug} className="entry">
                <div className="entry__head">
                  <h2 className="entry__title">
                    <Link to={`/blog/${p.slug}`}>{p.title}</Link>
                  </h2>
                  <p className="entry__where">{p.draft ? "Draft" : `${p.minutes} min read`}</p>
                </div>
                <time className="entry__when label" dateTime={p.date}>{formatPostDate(p.date)}</time>
                {p.summary && <p className="entry__line">{p.summary}</p>}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
