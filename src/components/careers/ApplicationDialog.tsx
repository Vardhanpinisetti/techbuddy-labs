import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, CircleCheck, LoaderCircle, X } from "lucide-react";
import type { Role } from "../../data/careers";

const experience = [
  "Student / Fresher",
  "Internship experience",
  "1–2 years",
  "3+ years",
];
type Errors = Record<string, string>;
function validate(form: HTMLFormElement) {
  const data = new FormData(form);
  const read = (key: string) => String(data.get(key) ?? "").trim();
  const errors: Errors = {};
  if (!read("name")) errors.name = "Enter a sample full name.";
  if (!read("email")) errors.email = "Enter a sample email address.";
  else if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(read("email")) ||
    form.querySelector<HTMLInputElement>("#demo-email")?.validity.typeMismatch
  )
    errors.email = "Enter a valid email address.";
  if (!experience.includes(read("experience")))
    errors.experience = "Choose an experience level.";
  const url = read("portfolio");
  if (url && (!/^https?:\/\//i.test(url) || !URL.canParse(url)))
    errors.portfolio = "Enter a valid HTTP or HTTPS URL.";
  if (!read("intro")) errors.intro = "Write a short introduction.";
  return errors;
}

export default function ApplicationDialog({
  role,
  close,
}: {
  role: Role;
  close: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const timer = useRef<number | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"editing" | "busy" | "done">("editing");
  const busy = status === "busy";
  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    el.querySelector<HTMLElement>("h2")?.focus({ preventScroll: true });
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    };
  }, []);
  useEffect(() => {
    if (status === "done")
      dialog.current?.querySelector<HTMLElement>('[role="status"]')?.focus();
  }, [status]);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (timer.current !== null) return;
    const form = event.currentTarget;
    const issues = validate(form);
    setErrors(issues);
    const first = Object.keys(issues)[0];
    if (first) {
      form.querySelector<HTMLElement>("#demo-" + first)?.focus();
      return;
    }
    timer.current = window.setTimeout(() => {
      form.reset();
      setStatus("done");
    }, 750);
    setStatus("busy");
  }
  function props(name: string) {
    return {
      name,
      id: "demo-" + name,
      "aria-invalid": !!errors[name],
      "aria-describedby": errors[name] ? "error-" + name : undefined,
      onInput: () => {
        if (errors[name]) setErrors({ ...errors, [name]: "" });
      },
    };
  }
  function error(name: string) {
    return (
      errors[name] && (
        <small role="alert" id={"error-" + name}>
          {errors[name]}
        </small>
      )
    );
  }
  return (
    <dialog
      className="cr-modal"
      aria-labelledby="apply-title"
      aria-describedby={status === "done" ? undefined : "practice-note"}
      ref={dialog}
      onClose={(event) => {
        // Let the native dialog release focus immediately and finish its CSS fade before unmounting.
        if (timer.current !== null) window.clearTimeout(timer.current);
        const fades = event.currentTarget.getAnimations();
        if (fades.length)
          void Promise.allSettled(
            fades.map((animation) => animation.finished),
          ).then(close);
        else close();
      }}
      onKeyDown={(e) => {
        if (e.key !== "Tab") return;
        const controls = Array.from(
          e.currentTarget.querySelectorAll<HTMLElement>(
            "button:enabled,input:enabled,select:enabled,textarea:enabled",
          ),
        );
        const first = controls[0],
          last = controls[controls.length - 1];
        if (
          e.shiftKey &&
          (document.activeElement === first ||
            !controls.includes(document.activeElement as HTMLElement))
        ) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }}
    >
      <div className="cr-top">
        <span className="cr-badge">Demo role</span>
        <button
          type="button"
          aria-label="Close application"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
      </div>
      <h2 id="apply-title" tabIndex={-1}>
        Apply for {role.title}
      </h2>
      {status === "done" ? (
        <div className="cr-success" role="status" tabIndex={-1}>
          <CircleCheck aria-hidden size={42} />
          <strong>Demo application completed.</strong>
          <p>No information was sent or stored.</p>
          <button className="btn" onClick={() => dialog.current?.close()}>
            Done
          </button>
        </div>
      ) : (
        <>
          <p id="practice-note">
            Practice application only. Use sample details. Nothing is sent to
            the company.
          </p>
          <form
            noValidate
            autoComplete="off"
            onSubmit={submit}
            aria-busy={busy}
          >
            <fieldset disabled={busy}>
              <label>
                Full Name
                <input {...props("name")} required maxLength={80} />
                {error("name")}
              </label>
              <label>
                Email Address
                <input
                  {...props("email")}
                  required
                  type="email"
                  maxLength={254}
                />
                {error("email")}
              </label>
              <label>
                Selected Role
                <input readOnly value={role.title} />
              </label>
              <label>
                Experience Level
                <select {...props("experience")} required defaultValue="">
                  <option value="">Choose experience</option>
                  {experience.map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
                {error("experience")}
              </label>
              <label className="cr-wide">
                Portfolio or GitHub URL (optional)
                <input
                  {...props("portfolio")}
                  type="url"
                  placeholder="https://example.com"
                  maxLength={500}
                />
                {error("portfolio")}
              </label>
              <label className="cr-wide">
                Short introduction or motivation
                <textarea
                  {...props("intro")}
                  rows={3}
                  maxLength={600}
                  required
                  placeholder="Up to 600 characters"
                />
                {error("intro")}
              </label>
              <label className="cr-wide cr-resume">
                <input type="checkbox" /> Include a sample résumé (optional, no
                upload)
              </label>
              <button className="btn cr-wide" type="submit">
                {busy ? (
                  <>
                    <LoaderCircle className="animate-spin" />
                    Simulating…
                  </>
                ) : (
                  <>
                    Submit Demo Application <ArrowRight />
                  </>
                )}
              </button>
            </fieldset>
          </form>
        </>
      )}
    </dialog>
  );
}
