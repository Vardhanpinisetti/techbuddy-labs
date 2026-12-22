import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { Sun, Moon, Pause, Play } from "lucide-react";
import { Link } from "react-router";
export function Brand() {
  return (
    <Link to="/" className="brand flex items-center gap-2">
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
  const [paused, setPaused] = useState(
    document.documentElement.classList.contains("paused"),
  );
  function switchTheme() {
    const update = () => {
      document.documentElement.dataset.theme = light ? "dark" : "light";
      flushSync(() => {
        if (!document.documentElement.hasAttribute("data-paired")) {
          document.documentElement.setAttribute("data-paired", "");
          window.dispatchEvent(new Event("artwork-ready"));
        }
        theme(!light);
      });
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
    <div className="display-controls">
      <button
        className="theme"
        aria-label="Light mode"
        aria-pressed={light}
        onClick={switchTheme}
      >
        <Sun />
        <Moon />
      </button>
      <button
        className="pause-motion"
        type="button"
        aria-pressed={paused}
        aria-label="Pause decorative motion"
        title={paused ? "Resume motion" : "Pause motion"}
        onClick={() => {
          setPaused(document.documentElement.classList.toggle("paused"));
        }}
      >
        {paused ? <Play size={16} /> : <Pause size={16} />}
      </button>
    </div>
  );
}
