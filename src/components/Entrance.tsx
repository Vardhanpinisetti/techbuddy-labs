import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import "./entrance.css";

// Mounted once above the routes so internal navigation never starts an intro.
export default function Entrance() {
  const { pathname, hash } = useLocation();
  const [visible, setVisible] = useState(
    () =>
      pathname === "/" &&
      !hash &&
      !document.documentElement.matches(".paused") &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    if (!visible) return;
    const finish = () => setVisible(false);
    const timer = window.setTimeout(finish, 6_000);
    // A browser restoring scroll position on refresh isn't a skip gesture.
    const events = ["keydown", "wheel", "touchmove", "pagehide"] as const;
    events.forEach((event) => window.addEventListener(event, finish));
    return () => {
      window.clearTimeout(timer);
      events.forEach((event) => window.removeEventListener(event, finish));
    };
  }, [visible]);

  if (!visible || pathname !== "/" || hash) return null;
  return (
    <button
      className="tbl-intro"
      aria-label="Skip logo animation"
      onClick={() => setVisible(false)}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) setVisible(false);
      }}
    >
      <span className="tbl-scene" aria-hidden="true">
        {/* The four contours from mark.svg share a single gradient. */}
        <svg viewBox="0 0 48 44" fill="url(#tbl-gold)">
          <defs>
            <linearGradient id="tbl-gold" gradientUnits="userSpaceOnUse" x2="16.8" y2="43">
              <stop stopColor="#ffbc32" />
              <stop offset="1" stopColor="#ff7520" />
            </linearGradient>
          </defs>
          <path d="M0 16Q0 13 3 10L11 2Q13 0 17 0H29L15 16Z" />
          <path d="M18 16 32 0H48L37 13Q34 16 31 16Z" />
          <path d="M14 24 19 18H30V30L19 43 14 38Z" />
          <path fill="#ac5821" d="M1 18H16L12 23V36L4 29Z" />
        </svg>
        <span className="tbl-name">TechBuddy Labs</span>
      </span>
      <span className="tbl-skip">Skip intro ›</span>
    </button>
  );
}
