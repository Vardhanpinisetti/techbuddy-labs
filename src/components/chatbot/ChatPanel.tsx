import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { ArrowUp, ArrowUpRight, Minus, RotateCcw, X } from "lucide-react";
import {
  guide,
  sensitive,
  suggestions,
  type Reply,
  type Context,
} from "./guide";

type Turn = { user: string; page: string; reply?: Reply };
type Props = {
  fromWelcome: boolean;
  open: boolean;
  hide: (clear: boolean, added: boolean) => void;
  onBrief: (s: string) => void;
};
export default function ChatPanel({ open, hide, onBrief, fromWelcome }: Props) {
  const dialog = useRef<HTMLDialogElement>(null),
    input = useRef<HTMLInputElement>(null),
    log = useRef<HTMLDivElement>(null);
  const [turns, update] = useState<Turn[]>([]);
  const [error, warn] = useState("");
  const [value, edit] = useState("");
  const { pathname } = useLocation();
  const page = pathname.split("/")[1];
  const navigate = useNavigate();
  const last = turns.at(-1),
    pending = !!last && !last.reply;
  const localTopic =
    page === "academy" || page === "careers" || page === "services"
      ? page
      : undefined;
  const context: Context =
    last?.page === page || last?.reply?.context?.project
      ? (last.reply?.context ?? {})
      : { topic: localTopic };
  const timer = useRef<number | undefined>(undefined);
  const previous = useRef({ text: "", time: 0 });
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (!open) return;
    const el = dialog.current!;
    el.showModal();
    input.current?.focus({ preventScroll: true });
    const viewport = window.visualViewport;
    const size = () => {
      el.style.setProperty(
        "--jy-height",
        (viewport?.height ?? innerHeight) + "px",
      );
      el.style.setProperty("--jy-top", (viewport?.offsetTop ?? 0) + "px");
    };
    size();
    viewport?.addEventListener("resize", size);
    return () => {
      el.close();
      viewport?.removeEventListener("resize", size);
    };
  }, [open]);
  useEffect(() => {
    if (!open || !log.current) return;
    const box = log.current;
    if (!turns.length) box.scrollTop = 0;
    else if (
      pending ||
      box.scrollHeight - box.scrollTop - box.clientHeight < 450
    )
      box.scrollTop = box.scrollHeight;
  }, [turns, open, pending]);
  function reset() {
    clearTimeout(timer.current);
    previous.current.text = "";
    update([]);
    edit("");
    warn("");
    input.current?.focus();
  }
  function close(clear = false, added = false) {
    if (clear) reset();
    dialog.current?.close();
    hide(clear, added);
  }
  function send(raw: string) {
    const text = raw.trim();
    if (pending) return;
    if (!text || text.length > 240) {
      warn("Enter a question of up to 240 characters.");
      return;
    }
    if (sensitive(text)) {
      edit("");
      warn(
        "Please leave out contact details, passwords and private information.",
      );
      return;
    }
    const now = Date.now();
    if (previous.current.text === text && now - previous.current.time < 1600) {
      warn("That message was just sent.");
      return;
    }
    previous.current = { text, time: now };
    warn("");
    edit("");
    const user = { user: text, page };
    update((old) => [...old.slice(-19), user]);
    input.current?.focus();
    timer.current = window.setTimeout(async () => {
      try {
        const reply = await guide.answer(text, context);
        update((old) => [...old.slice(0, -1), { ...user, reply }]);
      } catch {
        update((old) => old.slice(0, -1));
        warn("I couldn’t answer that. Please try again.");
      }
    }, 480);
  }
  const choices =
    (last?.page === page || context.project
      ? last?.reply?.choices
      : undefined) ?? suggestions(fromWelcome && !last ? "/" : pathname);
  return (
    <dialog
      ref={dialog}
      className="jy-panel"
      aria-labelledby="jy-name jy-tagline"
      aria-describedby="jy-disclosure"
      data-phase={pending ? "thinking" : last ? "reply" : "ready"}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
    >
      <div className="jy-bar">
        <span className="jy-avatar" aria-hidden="true" />
        <div>
          <strong id="jy-name">Lumi AI</strong>
          <small id="jy-tagline">Your Digital Buddy</small>
        </div>
        <button
          title="Clear conversation"
          aria-label="Clear conversation"
          onClick={reset}
        >
          <RotateCcw />
        </button>
        <button
          title="Minimize"
          aria-label="Minimize Lumi AI"
          onClick={() => close()}
        >
          <Minus />
        </button>
        <button
          title="Close and clear chat"
          aria-label="Close and clear chat"
          onClick={() => close(true)}
        >
          <X />
        </button>
      </div>
      <div className="jy-stream" ref={log}>
        <div
          role="log"
          aria-label="Conversation"
          aria-live="polite"
          aria-relevant="additions text"
        >
          <div className="jy-text">
            Hi, I’m Lumi! What would you like to explore today?
          </div>
          {turns.map(({ user, reply }, i) => (
            <div key={i}>
              <div className="jy-text jy-mine">{user}</div>
              {reply ? (
                <div className="jy-text">
                  {reply.text}
                  {reply.to && (
                    <Link to={reply.to} onClick={() => close()}>
                      {reply.label}
                      <ArrowUpRight size={16} />
                    </Link>
                  )}
                  {reply.summary && i === turns.length - 1 && (
                    <button
                      className="jy-add"
                      onClick={() => {
                        onBrief(reply.summary!);
                        update((old) => [
                          ...old.slice(0, -1),
                          {
                            user,
                            page,
                            reply: {
                              text: "Added to your contact draft. Nothing was sent.",
                            },
                          },
                        ]);
                        close(false, true);
                        navigate("/#contact");
                      }}
                    >
                      Add to contact draft
                    </button>
                  )}
                </div>
              ) : (
                <div className="jy-thinking" role="status">
                  Lumi is thinking<span className="sr-only">...</span>
                  <i />
                  <i />
                  <i />
                </div>
              )}
            </div>
          ))}
        </div>
        {!pending && (
          <div className="jy-options">
            {choices.map((q) => (
              <button key={q} onClick={() => send(q)}>
                {q}
              </button>
            ))}
          </div>
        )}
      </div>
      <form
        className="jy-compose"
        onSubmit={(e) => {
          e.preventDefault();
          send(value);
        }}
      >
        {error && <span role="alert">{error}</span>}
        <div>
          <input
            ref={input}
            aria-label="Message Lumi AI"
            aria-describedby="jy-disclosure"
            autoComplete="off"
            placeholder="Ask Lumi anything..."
            maxLength={240}
            value={value}
            onChange={(e) => {
              edit(e.target.value);
              warn("");
            }}
          />
          <button aria-label="Send message" disabled={pending}>
            <ArrowUp />
          </button>
        </div>
        <small id="jy-disclosure">
          Local site guide · No generative AI
          <br />
          Keep personal details out of chat.
        </small>
      </form>
    </dialog>
  );
}
