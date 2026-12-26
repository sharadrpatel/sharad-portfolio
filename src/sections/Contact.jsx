import { useEffect, useRef, useState } from "react";
import { PROFILE } from "../data/profile.js";
import Section from "../components/Section.jsx";

const CHANNELS = [
  { label: "LinkedIn", href: PROFILE.linkedin },
  { label: "GitHub", href: PROFILE.github },
  { label: "CV (PDF)", href: PROFILE.cv },
];

// Copies the address for visitors whose browser has no mail app set up, and
// says so. Falls back to selecting the address when the clipboard is blocked.
function CopyEmail({ email, targetId }) {
  const [state, setState] = useState("idle"); // idle | copied | failed
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(email);
      ok = true;
    } catch {
      const el = document.getElementById(targetId);
      if (el) {
        const range = document.createRange();
        range.selectNodeContents(el);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      }
    }
    setState(ok ? "copied" : "failed");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 2400);
  };

  return (
    <button type="button" className="copy" onClick={copy} data-state={state}>
      <span aria-live="polite">
        {state === "copied" ? "Address copied" : state === "failed" ? "Selected. Press Ctrl or ⌘ C" : "Copy address"}
      </span>
    </button>
  );
}

// The end of the page: the address as wide as it goes (.contact__email).
export default function Contact() {
  return (
    <Section id="contact" title="Contact" tone="end" quiet>
      <ul className="contact__links">
        <li>
          <CopyEmail email={PROFILE.email} targetId="contact-email" />
        </li>
        {CHANNELS.map((c) => (
          <li key={c.label}>
            <a href={c.href} target="_blank" rel="noopener">{c.label}</a>
          </li>
        ))}
      </ul>
      <div className="fit">
        <p className="contact__email">
          <a href={`mailto:${PROFILE.email}`} id="contact-email">
            {PROFILE.email}
          </a>
        </p>
      </div>
    </Section>
  );
}
