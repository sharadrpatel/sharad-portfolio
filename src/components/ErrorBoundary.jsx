import { Component } from "react";
import { PROFILE } from "../data/profile.js";

// If a page fails to render, say so plainly and keep the essentials reachable
// instead of leaving a blank screen.
export default class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.error(error);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <section role="alert">
        <div className="wrap row page-head">
          <p className="row__name">Error</p>
          <div className="row__body">
            <h1 className="page-head__title">This page failed to load.</h1>
            <p className="case__summary">
              Reloading usually fixes it. The CV and my email address work either way.
            </p>
            <ul className="out-links">
              <li><a href={window.location.pathname}>Reload the page</a></li>
              <li><a href={PROFILE.cv}>CV (PDF)</a></li>
              <li><a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a></li>
            </ul>
          </div>
        </div>
      </section>
    );
  }
}
