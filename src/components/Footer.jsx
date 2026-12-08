import { PROFILE } from "../data/profile.js";
import { BLOG } from "../data/blog.js";
import { Link } from "../lib/router.jsx";
import { Arrow } from "./ui.jsx";
import Signature from "./Signature.jsx";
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
    <footer className="site-footer">
      <div className="wrap site-footer__inner">
        <p className="site-footer__name">
          {PROFILE.name}
          <span>{PROFILE.degree}, {PROFILE.school}</span>
        </p>
        <ul className="site-footer__links">
          <li><a href={`mailto:${PROFILE.email}`}>Email</a></li>
          <li><a href={PROFILE.linkedin} target="_blank" rel="noopener">LinkedIn</a></li>
          <li><a href={PROFILE.github} target="_blank" rel="noopener">GitHub</a></li>
          <li><a href={PROFILE.cv} target="_blank" rel="noopener">CV</a></li>
          <li><Link to="/#experience">Experience</Link></li>
          <li><Link to="/blog">{BLOG.name}</Link></li>
          <li className="site-footer__replay-item">
            <button type="button" className="site-footer__replay" onClick={replayIntro}>
              <HelixMark />
              Replay intro
            </button>
          </li>
          <li>
            <Link to="/" className="site-footer__top">
              Top <Arrow dir="up" />
            </Link>
          </li>
        </ul>
        <p className="site-footer__note">© {new Date().getFullYear()} {PROFILE.name}. Built with React and Vite.</p>
      </div>
      <div className="wrap">
        <Signature />
      </div>
    </footer>
  );
}
