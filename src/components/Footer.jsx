import { PROFILE } from "../data/profile.js";
import { BLOG } from "../data/blog.js";
import { Link } from "../lib/router.jsx";
import { replayIntro } from "../lib/intro.js";

// A tiny double helix, the opening screen's molecule in miniature
function HelixMark() {
  return (
    <svg className="replay-mark" viewBox="0 0 28 12" width="32" height="14" aria-hidden="true">
      <path className="replay-mark__a" d="M1 6 C4.5 -1 8 -1 11.5 6 S18.5 13 22 6 S25.5 1 27 3" />
      <path className="replay-mark__b" d="M1 6 C4.5 13 8 13 11.5 6 S18.5 -1 22 6 S25.5 11 27 9" />
      <path className="replay-mark__rungs" d="M4 2.6v6.8M8 2.6v6.8M15 2.6v6.8M19 2.6v6.8M25 4v4" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="site-footer on-end">
      <div className="site-footer__inner">
        <p>© {new Date().getFullYear()} {PROFILE.name}</p>
        <ul className="site-footer__links">
          <li><Link to="/blog">{BLOG.name}</Link></li>
          <li className="site-footer__replay-item">
            <button type="button" className="site-footer__replay" onClick={replayIntro}>
              <HelixMark />
              Replay intro
            </button>
          </li>
          <li><Link to="/">Back to top</Link></li>
        </ul>
      </div>
    </footer>
  );
}
