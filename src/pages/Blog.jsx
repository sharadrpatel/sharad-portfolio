import { POSTS, formatPostDate } from "../lib/posts.js";
import { BLOG } from "../data/blog.js";
import { Link } from "../lib/router.jsx";

export default function Blog() {
  return (
    <section aria-labelledby="blog-title">
      <header className="page-head panel-wash">
        <div className="shell">
          <h1 id="blog-title" className="page-head__title">{BLOG.name}</h1>
          <p className="page-head__line">{BLOG.tagline}</p>
        </div>
      </header>
      <div className="shell sec">
        {POSTS.length === 0 ? (
          <p className="blog__empty">Nothing posted yet. I'm working on the first one.</p>
        ) : (
          <ul className="posts">
            {POSTS.map((p) => (
              <li key={p.slug} className="post-row">
                <h2 className="card__title">
                  <Link to={`/blog/${p.slug}`}>{p.title}</Link>
                </h2>
                <p className="card__meta">
                  <time dateTime={p.date}>{formatPostDate(p.date)}</time>
                  {p.draft ? ", draft" : `, ${p.minutes} min read`}
                </p>
                {p.summary && <p className="card__line">{p.summary}</p>}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
