import { Artwork } from "./Artwork";
import { useLocation, useOutletContext } from "react-router";
import { useEffect, type RefObject } from "react";
import { useImperativeHandle, useState, type FormEvent, type Ref } from "react";
import {
  ArrowUpRight,
  User,
  Mail,
  Tag,
  MessageSquare,
  LoaderCircle,
} from "lucide-react";
import { motion } from "framer-motion";
import { Wave } from "./Ocean";
const fields = [
  ["name", "Full Name", User],
  ["email", "Email Address", Mail],
  ["subject", "Subject", Tag],
  ["message", "Message", MessageSquare],
] as const;
async function simulateSubmission(_data: FormData) {
  if (!_data.has("message")) throw new Error("Missing form fields");
  await new Promise((resolve) => setTimeout(resolve, 900));
  return "Demo complete. Your entries passed validation. No email was sent.";
}
export type Inquiry = { selectService: (name: string) => void };
export default function Contact({ ref }: { ref: Ref<Inquiry> }) {
  const location = useLocation();
  const [draft, updateDraft, brief] =
    useOutletContext<
      [
        Record<string, string>,
        (data: Record<string, string>) => void,
        RefObject<string>,
      ]
    >();
  const [subject, choose] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false),
    [status, setStatus] = useState("");
  function clearFeedback(key: string) {
    setErrors((current) => ({ ...current, [key]: "", form: "" }));
    setStatus("");
  }
  useEffect(() => {
    if (location.hash !== "#contact" || !brief.current || busy) return;
    const message = [draft.message, brief.current].filter(Boolean).join("\n\n");
    brief.current = "";
    updateDraft({ ...draft, message });
    clearFeedback("message");
    if (!subject.trim()) {
      choose("Project enquiry");
      clearFeedback("subject");
    }
  }, [location, brief, busy, draft, updateDraft, subject]);
  useImperativeHandle(ref, () => ({
    selectService(name) {
      choose(name);
      clearFeedback("subject");
    },
  }));
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget,
      data = new FormData(form),
      issues: Record<string, string> = {};
    for (const [key, name] of fields) {
      const value = String(data.get(key)).trim();
      if (!value) issues[key] = name + " is required.";
      else if (key === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
        issues[key] = "Enter a valid email address.";
    }
    setErrors(issues);
    setStatus("");
    const first = Object.keys(issues)[0];
    if (first) {
      form.querySelector<HTMLElement>("#" + first)?.focus();
      return;
    }
    setBusy(true);
    try {
      setStatus(await simulateSubmission(data));
    } catch {
      setErrors({ form: "Simulation failed. Please try again." });
    } finally {
      setBusy(false);
    }
  }
  return (
    <section id="contact" data-page="Contact">
      <Artwork light={false}>
        <img
          className="reef night"
          loading="lazy"
          alt=""
          srcSet={`${import.meta.env.BASE_URL}ocean-mobile.webp 1000w, ${import.meta.env.BASE_URL}ocean.webp 1774w`}
          sizes="(max-width:740px) 360px, 1024px"
          src={`${import.meta.env.BASE_URL}ocean.webp`}
        />
      </Artwork>
      <Artwork light={true}>
        <img
          className="day shore west"
          srcSet={`${import.meta.env.BASE_URL}reef-mobile.webp 380w, ${import.meta.env.BASE_URL}reef.webp 800w`}
          sizes="(max-width:740px) 360px, 1024px"
          src={`${import.meta.env.BASE_URL}reef.webp`}
          alt=""
          loading="lazy"
        />
      </Artwork>
      <Artwork light={true}>
        <img
          className="day shore east"
          srcSet={`${import.meta.env.BASE_URL}reef-mobile.webp 380w, ${import.meta.env.BASE_URL}reef.webp 800w`}
          sizes="(max-width:740px) 360px, 1024px"
          src={`${import.meta.env.BASE_URL}reef.webp`}
          alt=""
          loading="lazy"
        />
      </Artwork>
      <Wave variant="surf" />
      <Wave variant="floor" />
      <div className="wrap relative grid items-center">
        <div>
          <div className="label">Get in touch</div>
          <h2>
            Let’s Build
            <br />
            Something Great
            <br />
            <i>Together</i>
          </h2>
          <p>
            Have a project in mind? Tell us about it and let’s explore how
            TechBuddy Labs can help bring your ideas to life.
          </p>
        </div>
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          noValidate
          onSubmit={submit}
          aria-label="Project inquiry"
        >
          {fields.map(([key, name, Icon]) => {
            const props = {
              id: key,
              name: key,
              placeholder: name,
              required: true,
              readOnly: busy,
              "aria-invalid": !!errors[key],
              "aria-describedby": errors[key] ? key + "-error" : undefined,
              ...(key === "subject" ? {} : { defaultValue: draft[key] ?? "" }),
              onInput: (
                e: FormEvent<HTMLInputElement | HTMLTextAreaElement>,
              ) => {
                clearFeedback(key);
                if (key !== "subject")
                  updateDraft({ ...draft, [key]: e.currentTarget.value });
              },
            };
            return (
              <div key={key} className="field relative">
                <label htmlFor={key}>
                  <Icon />
                  <span className="sr-only">{name}</span>
                </label>
                {key === "message" ? (
                  <textarea
                    {...props}
                    defaultValue={undefined}
                    value={draft.message ?? ""}
                    onInput={undefined}
                    onChange={props.onInput}
                    rows={3}
                  />
                ) : (
                  <input
                    {...props}
                    type={key === "email" ? "email" : "text"}
                    autoComplete={key === "subject" ? "off" : key}
                    {...(key === "subject"
                      ? {
                          value: subject,
                          onChange: (e) => choose(e.target.value),
                        }
                      : {})}
                  />
                )}
                {errors[key] && (
                  <small id={key + "-error"} role="alert">
                    {errors[key]}
                  </small>
                )}
              </div>
            );
          })}
          <div className="send flex flex-wrap items-center gap-3">
            <button className="btn" disabled={busy}>
              {busy ? (
                <>
                  Simulating <LoaderCircle className="animate-spin" />
                </>
              ) : (
                <>
                  Send Message <ArrowUpRight />
                </>
              )}
            </button>
            <small role="status">
              {status || "Demo only · No email will be sent."}
            </small>
            {errors.form && <small role="alert">{errors.form}</small>}
          </div>
        </motion.form>
      </div>
    </section>
  );
}
