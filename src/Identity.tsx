import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { Sun, Moon } from "lucide-react";
import { Link, useLocation } from "react-router";
export function Brand() {
  const home = useLocation().pathname === "/";
  return (
    <Link
      to={home ? "/#home" : "/"}
      onClick={() => {
        if (home) document.getElementById("home")?.scrollIntoView();
      }}
      className="brand flex items-center gap-2"
    >
      <img
        src={`${import.meta.env.BASE_URL}mark.svg`}
        width="45"
        height="42"
        alt=""
      />
      TechBuddy
      <br />
      Labs
    </Link>
  );
}

export function ThemeToggle() {
  const [light, theme] = useState(
    document.documentElement.dataset.theme === "light",
  );
  function switchTheme() {
    const update = () => {
      document.documentElement.dataset.theme = light ? "dark" : "light";
      flushSync(() => theme(!light));
    };
    if (
      document.startViewTransition &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const transition = document.startViewTransition(update);
      // Skip a stalled snapshot or a viewport change, but keep the theme update.
      const skip = () => transition.skipTransition();
      const timeout = window.setTimeout(skip, 1500);
      window.addEventListener("resize", skip, { once: true });
      const cleanup = () => {
        window.clearTimeout(timeout);
        window.removeEventListener("resize", skip);
      };
      // A skipped snapshot rejects ready even when the DOM change succeeds.
      void transition.ready.catch(cleanup);
      void transition.finished.then(cleanup, cleanup);
    } else update();
  }

  useEffect(() => {
    try {
      localStorage.theme = document.documentElement.dataset.theme;
    } catch {
      /* storage is optional */
    }
  }, [light]);

  return (
    <button
      className="theme"
      aria-label="Light mode"
      aria-pressed={light}
      onClick={switchTheme}
    >
      <Sun />
      <Moon />
    </button>
  );
}
