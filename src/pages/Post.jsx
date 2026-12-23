import { useMemo } from "react";
import { marked } from "marked";
import { formatPostDate } from "../lib/posts.js";
import { Link } from "../lib/router.jsx";
import { BLOG } from "../data/blog.js";

export default function Post({ post }) {
  // Posts are Markdown files from this repository, so their HTML is trusted.
  const html = useMemo(() => marked.parse(post.body), [post]);
  return (
    <article className="post" aria-labelledby="post-title">
      <header className="wrap row page-head">
        <p className="row__name">
          <Link to="/blog">{BLOG.name}</Link>
        </p>
        <div className="row__body">
          <h1 id="post-title" className="page-head__title">{post.title}</h1>
          <p className="case__note">
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>, {post.minutes} min read
            {post.draft && " (draft)"}
          </p>
        </div>
      </header>
      <div className="wrap row">
        <div className="row__body">
          <div className="post-body" dangerouslySetInnerHTML={{ __html: html }} />
          {post.tags.length > 0 && <p className="case__note">Topics: {post.tags.join(", ")}</p>}
        </div>
      </div>
    </article>
  );
}
