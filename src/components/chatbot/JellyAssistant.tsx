import { ArrowRight, X } from "lucide-react";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import WhatsAppLink from "./WhatsAppLink";
import "./chatbot.css";
const ChatPanel = lazy(() => import("./ChatPanel"));
const greeting = [
  "Hi there! 👋",
  "I'm Lumi, your digital buddy at TechBuddy Labs.",
  "How can I help you today?",
];

function Welcome({ open, dismiss }: { open: () => void; dismiss: () => void }) {
  let index = 0;
  return (
    <aside
      className="jy-welcome"
      aria-label="Lumi AI welcome"
      onKeyDown={(event) => {
        if (event.key === "Escape") dismiss();
      }}
    >
      <button
        className="jy-dismiss"
        aria-label="Dismiss greeting"
        onClick={dismiss}
      >
        <X size={18} />
      </button>
      <strong className="jy-brand">Lumi AI</strong>
      <div aria-hidden="true" className="jy-copy">
        {greeting.map((line) => (
          <p key={line}>
            {Array.from(line, (char) => (
              <span
                key={index}
                style={{ animationDelay: 760 + index++ * 22 + "ms" }}
              >
                {char}
              </span>
            ))}
          </p>
        ))}
      </div>
      <button className="jy-start" onClick={open} aria-haspopup="dialog">
        Let's Chat <ArrowRight size={17} />
      </button>
    </aside>
  );
}

// Keep an unanswered greeting pending across reloads. Older builds wrote
// jelly.greeted before the first paint, so that flag cannot prove dismissal.
const handledKey = "jellish.welcome.handled";
let handled = false;
if (
  import.meta.env.DEV &&
  new URLSearchParams(location.search).has("resetWelcome")
) {
  try {
    sessionStorage.removeItem(handledKey);
  } catch {
    // A fresh document already resets the in-memory fallback.
  }
  const url = new URL(location.href);
  url.searchParams.delete("resetWelcome");
  history.replaceState(history.state, "", url);
}
function markHandled() {
  handled = true;
  try {
    sessionStorage.setItem(handledKey, "1");
  } catch {
    /* Memory fallback */
  }
}

export default function JellyAssistant({
  onBrief,
}: {
  onBrief: (value: string) => void;
}) {
  const [state, set] = useState<
    "idle" | "hello" | "open" | "away" | "bye" | "success"
  >("idle");
  const trigger = useRef<HTMLButtonElement>(null);
  const dock = useRef<HTMLDivElement>(null);
  const [entry, setEntry] = useState<"welcome" | "launcher">();
  useEffect(() => {
    if (handled) return;
    try {
      if (sessionStorage.getItem(handledKey) === "1") return;
    } catch {
      /* Storage unavailable */
    }
    let timer: number;
    function greet() {
      if (handled) return;
      if (
        document.hidden ||
        document.querySelector(".tbl-intro,dialog[open],header .expanded") ||
        !dock.current?.offsetWidth
      ) {
        timer = window.setTimeout(greet, 750);
        return;
      }
      set("hello");
    }
    const schedule = () => {
      timer = window.setTimeout(greet, 3000);
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      window.removeEventListener("load", schedule);
      clearTimeout(timer);
    };
  }, []);
  function open(source: "welcome" | "launcher") {
    markHandled();
    setEntry(source);
    set("open");
  }
  return createPortal(
    <>
      <div
        className="jy-dock"
        role="region"
        aria-label="Contact assistants"
        data-action={state}
        ref={dock}
      >
        <span className="sr-only" aria-live="polite" aria-atomic="true">
          {state === "hello" ? greeting.join(" ") : ""}
        </span>
        {state === "hello" && (
          <Welcome
            open={() => open("welcome")}
            dismiss={() => {
              markHandled();
              set("idle");
              trigger.current?.focus({ preventScroll: true });
            }}
          />
        )}
        {state !== "open" && <WhatsAppLink />}
        <button
          type="button"
          ref={trigger}
          className="jy-launch"
          title="Lumi AI — Your Digital Buddy"
          aria-label="Ask Lumi AI"
          aria-haspopup="dialog"
          aria-expanded={state === "open"}
          onClick={() => open("launcher")}
        >
          <span
            className="jy-mascot"
            aria-hidden="true"
            onAnimationEnd={(event) => {
              if (event.target === event.currentTarget && state === "away")
                set("idle");
            }}
          >
            <span className="jy-avatar" />
            <i />
            <i />
          </span>
        </button>
      </div>
      {entry && (
        <Suspense
          fallback={
            <span role="status" className="sr-only">
              Opening Lumi AI…
            </span>
          }
        >
          <ChatPanel
            fromWelcome={entry === "welcome"}
            open={state === "open"}
            onBrief={onBrief}
            hide={(clear, added) => {
              set(added ? "success" : clear ? "bye" : "away");
              trigger.current?.focus({ preventScroll: true });
            }}
          />
        </Suspense>
      )}
    </>,
    document.body,
  );
}
