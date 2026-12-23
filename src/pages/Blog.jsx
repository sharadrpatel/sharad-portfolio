import { POSTS, formatPostDate } from "../lib/posts.js";
import { BLOG } from "../data/blog.js";
import { Link } from "../lib/router.jsx";

export default function Blog() {
  return (
    <section className="blog" aria-labelledby="blog-title">
      <header className="wrap row page-head">
        <p className="row__name">
          <Link to="/">Home</Link>
        </p>
        <div className="row__body">
          <h1 id="blog-title" className="page-head__title">{BLOG.name}</h1>
          <p className="case__summary">{BLOG.tagline}</p>
        </div>
      </header>

      <div className="wrap row blog__list">
        <div className="row__body">
          {POSTS.length === 0 ? (
            <p>Nothing posted yet. I'm working on the first one.</p>
          ) : (
            <ul className="entries">
              {POSTS.map((p) => (
                <li key={p.slug} className="entry">
                  <h2 className="entry__title">
                    <Link to={`/blog/${p.slug}`}>{p.title}</Link>
                  </h2>
                  {p.summary && <p className="entry__line">{p.summary}</p>}
                  <p className="entry__meta">
                    <time dateTime={p.date}>{formatPostDate(p.date)}</time>
                    <span>{p.draft ? "Draft" : `${p.minutes} min read`}</span>
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
