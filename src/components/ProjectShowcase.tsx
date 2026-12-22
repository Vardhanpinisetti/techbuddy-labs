import { Artwork } from "../Artwork";
import { useRef } from "react";
import { Link } from "react-router";
import {
  ArrowRight,
  X,
  ListTodo,
  Kanban,
  ShieldCheck,
  Cable,
  Circle,
  CircleDot,
  CircleCheck,
} from "lucide-react";

const projects = [
  {
    title: "Startup Website",
    image: "home",
    to: "/",
    action: "Explore Website",
    description:
      "A responsive cinematic website demonstrating modern frontend development, dual-theme design, interactive animations and accessible navigation.",
  },
  {
    title: "Learning Platform",
    image: "academy",
    to: "/academy",
    action: "Explore Academy",
    description:
      "An interactive learning experience demonstrating course discovery, lesson navigation and browser-local demo progress.",
  },
  {
    title: "Business Workflow",
    action: "Explore Concept",
    description:
      "An example of how business applications could organize tasks, simplify workflows and support digital operations.",
  },
];
const capabilities = [
  [
    ListTodo,
    "Task organization",
    "Group related tasks by project and assign a clear owner to each one.",
  ],
  [
    Kanban,
    "Workflow tracking",
    "Move work from planning through review and flag blocked tasks.",
  ],
  [
    ShieldCheck,
    "Role-based access",
    "Consider who should be able to view, edit or approve a task.",
  ],
  [
    Cable,
    "Business application integration",
    "Connect approved tools so a new support request could create a task automatically.",
  ],
] as const;

function WorkflowPreview() {
  return (
    <div className="ab-board">
      {(
        [
          [Circle, "To do", "Draft brief"],
          [CircleDot, "In progress", "Design flow"],
          [CircleCheck, "Done", "Review scope"],
        ] as const
      ).map(([Icon, status, task]) => (
        <div key={status}>
          <Icon size={16} />
          {status}
          <span>{task}</span>
        </div>
      ))}
    </div>
  );
}

export default function ProjectShowcase() {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <section id="work">
      <h2>Our Work</h2>
      <p>Assessment projects and illustrative concepts.</p>
      <div className="ab-projects">
        {projects.map(({ title, image, to, description, action }) => (
          <article className="sv-panel" key={title}>
            <div className="ab-preview" aria-hidden>
              {image ? (
                ["dark", "light"].map((theme, i) => (
                  <Artwork key={theme} light={i === 1}>
                    <img
                      className={i ? "day" : "night"}
                      loading="lazy"
                      alt=""
                      src={
                        import.meta.env.BASE_URL +
                        "assets/about/" +
                        image +
                        "-" +
                        theme +
                        ".webp"
                      }
                    />
                  </Artwork>
                ))
              ) : (
                <WorkflowPreview />
              )}
            </div>
            <div>
              <h3>{title}</h3>
              <small>
                {to
                  ? "Implemented assessment prototype."
                  : "Illustrative concept."}
              </small>
              <p>{description}</p>
              {to ? (
                <Link to={to}>
                  {action}
                  <ArrowRight aria-hidden />
                </Link>
              ) : (
                <button
                  ref={trigger}
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => dialog.current?.showModal()}
                >
                  {action}
                  <ArrowRight aria-hidden />
                </button>
              )}
            </div>
          </article>
        ))}
      </div>
      <dialog
        className="ab-dialog"
        ref={dialog}
        aria-labelledby="concept-title"
        aria-describedby="concept-description"
        onClose={() => trigger.current?.focus({ preventScroll: true })}
        onKeyDown={(e) => {
          if (e.key !== "Tab") return;
          const first = e.currentTarget.querySelector("button")!;
          const last = e.currentTarget.querySelector("a")!;
          if (e.shiftKey && e.target === first) {
            e.preventDefault();
            last.focus();
          }
          if (!e.shiftKey && e.target === last) {
            e.preventDefault();
            first.focus();
          }
        }}
      >
        <div>
          <h2 id="concept-title">Business Workflow</h2>
          <button
            aria-label="Close concept"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </div>
        <p id="concept-description">
          This is an illustrative concept, not an implemented client project.
        </p>
        <h3>Potential capabilities</h3>
        <dl>
          {capabilities.map(([Icon, name, copy]) => (
            <div key={name}>
              <dt>
                <Icon aria-hidden size={20} />
                {name}
              </dt>
              <dd>{copy}</dd>
            </div>
          ))}
        </dl>
        <Link
          className="btn"
          to="/services?service=digital-solutions#capabilities"
        >
          Digital Solutions <ArrowRight aria-hidden />
        </Link>
      </dialog>
    </section>
  );
}
