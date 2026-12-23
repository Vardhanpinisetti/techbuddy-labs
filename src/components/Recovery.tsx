import { Component, useEffect, useState, type ReactNode } from "react";
export function Connectivity() {
  const [offline, setOffline] = useState(!navigator.onLine);
  useEffect(() => {
    const update = () => setOffline(!navigator.onLine);
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);
  return offline ? (
    <div role="alert" className="connection-note">
      You’re offline. Reconnect to load new pages or sign in.
    </div>
  ) : null;
}
export class Recovery extends Component<{ children: ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className="route-loading">
        <div className="wrap recovery">
          <p className="eyebrow">TechBuddy Labs</p>
          <h1>{navigator.onLine ? "Unexpected error" : "You’re offline"}</h1>
          <p role="alert">
            This view couldn’t load. Check your connection before retrying.
            Unsaved entries may be lost.
          </p>
          <button className="btn" onClick={() => window.location.reload()}>
            Retry
          </button>
          <a className="btn outline-btn" href={import.meta.env.BASE_URL}>
            Back to Home
          </a>
        </div>
      </main>
    );
  }
}
