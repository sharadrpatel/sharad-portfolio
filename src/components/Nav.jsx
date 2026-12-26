import { useEffect, useRef, useState } from "react";
import { Link, navigate } from "../lib/router.jsx";
import { PROFILE } from "../data/profile.js";
import { BLOG } from "../data/blog.js";
import ThemeToggle from "./ThemeToggle.jsx";
import { holdScroll, releaseScroll } from "../lib/scrolling.js";
import { onScrollFrame } from "../lib/scroll.js";

// The bar carries the main stops; the menu on small screens lists everything.
// Contact is the end of the page, and Cross Sections is in the footer.
export const NAV = [
  { id: "research", label: "Research", primary: true },
  { id: "projects", label: "Projects", primary: true },
  { id: "publications", label: "Publications", primary: true },
  { id: "experience", label: "Experience", primary: true },
  { id: "about", label: "About", primary: true },
  { id: "contact", label: "Contact" },
  { id: "blog", label: BLOG.name, to: "/blog" },
];

// Tracks which homepage section sits under the reading line.
function useActiveSection(enabled) {
  const [active, setActive] = useState(null);
  useEffect(() => {
    if (!enabled) {
      setActive(null);
      return;
    }
    const els = NAV.map((n) => document.getElementById(n.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-35% 0px -60% 0px" }
    );
    els.forEach((el) => io.observe(el));
    const onScroll = () => {
      if (window.scrollY < 200) setActive(null);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [enabled]);
  return active;
}

export default function Nav({ path, section }) {
  const isHome = path === "/";
  const active = useActiveSection(isHome);
  const current = isHome ? active : section;
  const [scrolled, setScrolled] = useState(false);
  // Every page opens on a red band (data-band-head); over it the bar is white
  const [over, setOver] = useState(true);
  // Tucks away while reading down the page, comes back on any scroll up.
  const [tucked, setTucked] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const toggleRef = useRef(null);
  // A link tapped in the menu waits for the menu to close: while it is open
  // the page is held still, and a scroll asked for then would go nowhere.
  const pending = useRef(null);

  useEffect(() => {
    let lastY = window.scrollY;
    let y = lastY;
    let band = true;
    const overBand = () => {
      const head = document.querySelector("[data-band-head]");
      return head ? head.getBoundingClientRect().bottom > 72 : window.scrollY < 200;
    };
    setOver(overBand());
    setScrolled(y > 8);
    // On the shared scroll loop (src/lib/scroll.js), so its reads land with
    // everyone else's before anything on the page is written
    return onScrollFrame({
      read() {
        y = window.scrollY;
        band = overBand();
      },
      write() {
        setScrolled(y > 8);
        setOver(band);
        if (Math.abs(y - lastY) > 6) {
          setTucked(y > 320 && y > lastY);
          lastY = y;
        }
      },
    });
  }, [path]);

  useEffect(() => setOpen(false), [path]);

  useEffect(() => {
    if (!open) return;
    holdScroll();
    // Everything behind the open menu is out of reach of the keyboard and
    // screen readers until it closes.
    const behind = [document.getElementById("main"), document.querySelector(".site-footer")].filter(Boolean);
    behind.forEach((el) => el.setAttribute("inert", ""));
    menuRef.current?.querySelector("a")?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onResize = () => window.innerWidth >= 900 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      behind.forEach((el) => el.removeAttribute("inert"));
      releaseScroll();
      const go = pending.current;
      pending.current = null;
      if (go) requestAnimationFrame(go);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <>
      <header
        className={`site-nav ${isHome ? "is-home" : ""} ${scrolled ? "is-scrolled" : ""} ${over || open ? "on-band" : ""} ${open ? "is-open" : ""} ${
          tucked && !open ? "is-tucked" : ""
        }`}
        onFocus={() => setTucked(false)}
      >
        <div className="site-nav__inner">
          <Link to="/" className="wordmark">
            <span>
              {PROFILE.name}
              <span className="visually-hidden">, home</span>
            </span>
          </Link>

          <nav className="site-nav__links" aria-label="Primary">
            <ul>
              {NAV.filter((n) => n.primary).map((n) => (
                <li key={n.id}>
                  <Link to={n.to ?? `/#${n.id}`} aria-current={current === n.id ? "true" : undefined}>
                    {n.label}
                  </Link>
                </li>
              ))}
              <li>
                <a href={PROFILE.cv} target="_blank" rel="noopener">
                  CV<span className="visually-hidden"> (PDF, opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </nav>

          <ThemeToggle />

          <button
            ref={toggleRef}
            type="button"
            className="site-nav__toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </header>

      <div id="mobile-menu" ref={menuRef} className="mobile-menu on-band" hidden={!open}>
        <nav aria-label="Primary mobile">
          <ul>
            {NAV.map((n) => (
              <li key={n.id}>
                <Link
                  to={n.to ?? `/#${n.id}`}
                  onClick={(e) => {
                    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                    e.preventDefault();
                    const to = n.to ?? `/#${n.id}`;
                    const source = e.currentTarget;
                    pending.current = () => navigate(to, { source });
                    setOpen(false);
                  }}
                  aria-current={current === n.id ? "true" : undefined}
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mobile-menu__foot">
            <a href={PROFILE.cv} target="_blank" rel="noopener">CV (PDF)</a>
            <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
          </div>
        </nav>
      </div>
    </>
  );
}
