import { POSTS, formatPostDate } from "../lib/posts.js";
import { BLOG } from "../data/blog.js";
import { Link } from "../lib/router.jsx";

export default function Blog() {
  return (
    <section className="plain-page" aria-labelledby="blog-title">
      <header className="page-head on-band" data-band-head>
        <h1 id="blog-title" className="page-head__title">{BLOG.name}</h1>
        <p className="page-head__line">{BLOG.tagline}</p>
      </header>
      <div className="sec">
        {POSTS.length === 0 ? (
          <p className="blog__empty">No posts yet.</p>
        ) : (
          <ul className="entries">
            {POSTS.map((p) => (
              <li key={p.slug} className="entry">
                <div className="entry__row">
                  <div className="entry__head">
                    <h2 className="entry__title">
                      <Link to={`/blog/${p.slug}`}>{p.title}</Link>
                    </h2>
                    <p className="entry__where">
                      <time dateTime={p.date}>{formatPostDate(p.date)}</time>, {p.draft ? "draft" : `${p.minutes} min read`}
                    </p>
                  </div>
                  {p.summary && <p className="entry__line">{p.summary}</p>}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
