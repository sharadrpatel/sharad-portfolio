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
        <header className="page-head panel-wash">
          <div className="shell">
          <h1 className="page-head__title">This page failed to load</h1>
          <p className="page-head__line">
            <a href={window.location.pathname}>Reloading</a> usually fixes it. <a href={PROFILE.cv}>My CV</a> and{" "}
            <a href={`mailto:${PROFILE.email}`}>email address</a> work either way.
          </p>
        </div>
      </header>
      </section>
    );
  }
}
