import "./auth.css";
import { Artwork } from "../Artwork";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link, useLocation, useOutlet, useNavigate } from "react-router";
import { request, ApiError } from "./api";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Eye,
  EyeOff,
  LoaderCircle,
  LockKeyhole,
  Mail,
  MailCheck,
  UserRound,
  CircleCheck,
  Check,
} from "lucide-react";
import { Brand, ThemeToggle } from "../Identity";
import { Bubbles, Wave } from "../Ocean";
import {
  simulateRequest,
  validate,
  type Mode,
  type Field,
  type Issues,
} from "./prototype";

const pages = {
  login: {
    eyebrow: "Welcome Back",
    heading: <>Log In to Your Account</>,
    text: "Access your TechBuddy Labs account and continue your journey with us.",
    button: "Log In",
    fields: ["email", "password"],
  },
  signup: {
    eyebrow: "Create Your Account",
    heading: (
      <>
        Join TechBuddy <em>Labs</em>
      </>
    ),
    text: "Create your account and start building digital solutions with us.",
    button: "Sign Up",
    fields: ["name", "email", "password", "confirm"],
  },
  "forgot-password": {
    eyebrow: "",
    heading: (
      <>
        Forgot Your <b>Password?</b>
      </>
    ),
    text: "Enter your email address and we’ll help you reset your password.",
    button: "Send Reset Link",
    fields: ["email"],
  },
} as const;

function AuthBackground() {
  return (
    <div aria-hidden="true" className="auth-sea">
      <div className="night depth" />
      <div className="day depth" />
      <div className="rays" />
      {["night", "day"].map((theme) => {
        const image = theme === "night" ? "jelly" : "sunfish";
        return (
          <Artwork key={theme} light={theme === "day"}>
            <div className={"swimmers " + theme}>
              <picture>
                <source
                  media="(max-width:740px)"
                  srcSet={import.meta.env.BASE_URL + image + "-mobile.webp"}
                />
                <img
                  width="1254"
                  height="1254"
                  className="jelly"
                  src={import.meta.env.BASE_URL + image + ".webp"}
                  alt=""
                />
              </picture>
              <img
                className="far"
                src={import.meta.env.BASE_URL + image + "-small.webp"}
                alt=""
              />
            </div>
          </Artwork>
        );
      })}
      <Bubbles />
      <div className="auth-specks" />
      <Wave variant="crest" />
      <Wave variant="seabed" />
      <img
        className="reef-left"
        srcSet={
          import.meta.env.BASE_URL +
          "reef-mobile.webp 380w, " +
          import.meta.env.BASE_URL +
          "reef.webp 800w"
        }
        sizes="(max-width:740px) 38vw, 42vw"
        src={import.meta.env.BASE_URL + "reef.webp"}
        alt=""
      />
      <img
        className="reef-right"
        srcSet={
          import.meta.env.BASE_URL +
          "reef-mobile.webp 380w, " +
          import.meta.env.BASE_URL +
          "reef.webp 800w"
        }
        sizes="(max-width:740px) 38vw, 42vw"
        src={import.meta.env.BASE_URL + "reef.webp"}
        alt=""
      />
    </div>
  );
}
export function AuthLayout() {
  const { pathname } = useLocation();
  const outlet = useOutlet();
  const reduce = useReducedMotion();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  useEffect(
    () => () => {
      document.title = "TechBuddy Labs — Digital Product Studio";
    },
    [],
  );
  return (
    <main
      className="auth"
      onPointerMove={(e) => {
        if (
          e.pointerType !== "mouse" ||
          reduce ||
          document.documentElement.classList.contains("lite")
        )
          return;
        const el = e.currentTarget;
        el.style.setProperty(
          "--drift-x",
          (e.clientX / innerWidth - 0.5) * 18 + "px",
        );
        el.style.setProperty(
          "--drift-y",
          (e.clientY / innerHeight - 0.5) * 12 + "px",
        );
      }}
    >
      <AuthBackground />
      <div className="auth-tools">
        <Link to="/">
          <ArrowLeft size={18} />
          Back to Home
        </Link>
        <ThemeToggle />
      </div>
      <motion.section
        aria-label="Account access"
        layout
        className="auth-card"
        initial={{ opacity: 0, y: reduce ? 0 : 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reduce ? 0 : 0.42,
          layout: { duration: reduce ? 0 : 0.36, ease: "easeOut" },
        }}
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse" || reduce) return;
          const b = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty(
            "--reflection",
            e.clientX - b.left + "px " + (e.clientY - b.top) + "px",
          );
        }}
      >
        <Brand />
        <AnimatePresence initial={false} mode="wait">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: reduce ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, pointerEvents: "none" }}
            transition={{ duration: reduce ? 0 : 0.23 }}
          >
            {outlet}
          </motion.div>
        </AnimatePresence>
      </motion.section>
    </main>
  );
}
const labels = {
  name: "Full Name",
  email: "Email Address",
  password: "Password",
  confirm: "Confirm Password",
};
function passwordScore(value: string) {
  if (!value) return 0;
  const score =
    value.length < 8
      ? 1
      : 1 +
        Number(value.length >= 12) +
        Number(/[a-z]/.test(value) && /[A-Z]/.test(value)) +
        Number(/\d/.test(value) && /[^a-z0-9]/i.test(value));
  return score;
}
function Strength({ score }: { score: number }) {
  return (
    <div className="strength" role="status">
      {[1, 2, 3, 4].map((i) => (
        <i key={i} data-on={score >= i} />
      ))}
      Password strength · {["", "Weak", "Fair", "Good", "Strong"][score]}
    </div>
  );
}
function AuthInput({
  field,
  mode,
  error,
  index,
  clear,
}: {
  field: Field;
  mode: Mode;
  error?: string;
  index: number;
  clear: () => void;
}) {
  const [visible, show] = useState(false);
  const [strength, setStrength] = useState(0);
  const secret = field === "password" || field === "confirm";
  const Icon = secret ? LockKeyhole : field === "name" ? UserRound : Mail;
  const id = mode + "-" + field;
  return (
    <motion.div
      className="auth-field"
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, delay: 0.08 + index * 0.055 }}
    >
      <label htmlFor={id} className="sr-only">
        {labels[field]}
      </label>
      <div className="auth-control">
        <Icon aria-hidden size={21} />
        <input
          id={id}
          name={field}
          type={
            secret
              ? visible
                ? "text"
                : "password"
              : field === "email"
                ? "email"
                : "text"
          }
          required
          aria-invalid={!!error}
          aria-describedby={error ? id + "-error" : undefined}
          placeholder={
            mode === "forgot-password"
              ? "Enter your email address"
              : labels[field]
          }
          autoComplete={
            secret
              ? mode === "signup"
                ? "new-password"
                : "current-password"
              : field
          }
          onInput={(e) => {
            clear();
            if (field === "password" && mode === "signup")
              setStrength(passwordScore(e.currentTarget.value));
          }}
        />
        {secret && (
          <button
            type="button"
            aria-controls={id}
            aria-label={
              (visible ? "Hide " : "Show ") + labels[field].toLowerCase()
            }
            onClick={() => show(!visible)}
          >
            {visible ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        )}
      </div>
      {strength > 0 && <Strength score={strength} />}
      {error && (
        <small role="alert" id={id + "-error"}>
          {error}
        </small>
      )}
    </motion.div>
  );
}
export function AuthPage({ mode }: { mode: Mode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const connected = import.meta.env.MODE === "connected" && mode === "login";
  const config = pages[mode],
    login = mode === "login",
    reset = mode === "forgot-password";
  const [issues, setIssues] = useState<Issues>({});
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    document.title =
      (reset ? "Forgot Password" : config.button) + " | TechBuddy Labs";
    heading.current?.focus({ preventScroll: true });
  }, [config, reset]);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const errors = validate(mode, data);
    setIssues(errors);
    const first = Object.keys(errors)[0];
    if (first) {
      form.querySelector<HTMLInputElement>('[name="' + first + '"]')?.focus();
      return;
    }
    setBusy(true);
    try {
      if (connected) {
        await request("/auth/login", "POST", {
          email: data.get("email"),
          password: data.get("password"),
        });
        form.reset();
        if (form.isConnected) navigate("/security-demo", { replace: true });
      } else setFeedback(await simulateRequest(mode));
    } catch (error) {
      setIssues({
        form: connected
          ? error instanceof ApiError && error.status === 401
            ? "Invalid email or password."
            : error instanceof ApiError && error.status === 429
              ? "Too many attempts. Please wait and try again."
              : "Sign-in unavailable. Check the demo server and try again."
          : "The simulation couldn’t finish. Please try again.",
      });
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className={"auth-content " + mode}>
      {config.eyebrow && <div className="auth-kicker">{config.eyebrow}</div>}
      <h1 tabIndex={-1} ref={heading}>
        {config.heading}
      </h1>
      {!feedback ? (
        <>
          <p>
            {connected
              ? location.state?.signedOut
                ? "Signed out of the security demo."
                : "Connected security demo · Seeded accounts only."
              : config.text}
          </p>
          <form
            className="auth-form"
            method="post"
            onSubmit={submit}
            noValidate
          >
            <fieldset disabled={busy}>
              {config.fields.map((field, index) => (
                <AuthInput
                  key={field}
                  field={field}
                  index={index}
                  mode={mode}
                  error={issues[field]}
                  clear={() =>
                    setIssues((prev) => ({
                      ...prev,
                      [field]: undefined,
                      form: undefined,
                      ...(field === "password" ? { confirm: undefined } : {}),
                    }))
                  }
                />
              ))}
              {login && (
                <div className="auth-options">
                  {connected ? (
                    <span>Limited session</span>
                  ) : (
                    <label>
                      <input type="checkbox" name="remember" />
                      <Check size={15} />
                      Remember Me
                    </label>
                  )}
                  <Link to="/forgot-password">Forgot Password?</Link>
                </div>
              )}
              <button type="submit" className="btn auth-submit" disabled={busy}>
                {busy ? (
                  <>
                    <LoaderCircle className="animate-spin" />
                    {connected ? "Signing in…" : "Simulating…"}
                  </>
                ) : (
                  <>
                    {config.button}
                    {login ? <ArrowRight /> : <ArrowUpRight />}
                  </>
                )}
              </button>
            </fieldset>
            {issues.form && <small role="alert">{issues.form}</small>}
          </form>
        </>
      ) : (
        <motion.div
          className="auth-feedback"
          tabIndex={-1}
          ref={(el) => {
            el?.focus();
          }}
          role="status"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {reset ? <MailCheck /> : <CircleCheck />}
          <h2>Simulation complete</h2>
          <p>{feedback}</p>
          <button type="button" onClick={() => setFeedback("")}>
            Return to form
          </button>
        </motion.div>
      )}
      <div className="auth-links">
        {reset ? (
          <Link to="/login">
            <ArrowLeft size={19} /> Back to Log In
          </Link>
        ) : login ? (
          <>
            Don’t have an account? <Link to="/signup">Create Account</Link>
          </>
        ) : (
          <>
            Already have an account? <Link to="/login">Log In</Link>
          </>
        )}
      </div>
      {!feedback && (
        <small className="auth-note">
          {connected ? (
            "Remember Me is disabled. Sessions expire automatically."
          ) : (
            <>
              Simulation ·{" "}
              {reset
                ? "No email will be sent."
                : "Use sample details. No credentials are saved."}
            </>
          )}
        </small>
      )}
    </div>
  );
}
