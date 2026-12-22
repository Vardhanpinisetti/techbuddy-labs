import { useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  CircleCheck,
  Search,
  X,
} from "lucide-react";
import { departments, roles, roleTypes, type Role } from "../../data/careers";
import ApplicationDialog from "./ApplicationDialog";

function RoleHeading({ role }: { role: Role }) {
  return (
    <>
      <div className="cr-row">
        <h3>{role.title}</h3>
        <span className="cr-badge">Demo role</span>
      </div>
      <div className="cr-meta">
        <BriefcaseBusiness aria-hidden size={16} />
        {role.department} · {role.type} (Demo)
      </div>
      <p>{role.overview}</p>
    </>
  );
}
function Details({ role }: { role: Role }) {
  const [applying, setApplying] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <div
      className="cr-detail sv-panel"
      id="role-details"
      tabIndex={-1}
      role="region"
      aria-label={"Role details for " + role.title}
    >
      <div key={role.title} className="cr-fade">
        <RoleHeading role={role} />
        <h4>Example responsibilities</h4>
        <ul>
          {role.responsibilities.map((item) => (
            <li key={item}>
              <CircleCheck size={18} aria-hidden />
              {item}
            </li>
          ))}
        </ul>
        <h4>Example required skills</h4>
        <div className="cr-skills">
          {role.skills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
        <h4>Learning areas</h4>
        <p>{role.learning.join(" · ")}</p>
      </div>
      <button
        className="btn"
        ref={trigger}
        aria-haspopup="dialog"
        onClick={() => setApplying(true)}
      >
        Open Demo Application <ArrowUpRight />
      </button>
      <p className="cr-note">
        Demo only. No application will be submitted to TechBuddy Labs.
      </p>
      {applying && (
        <ApplicationDialog
          role={role}
          close={() => {
            setApplying(false);
            trigger.current?.focus({ preventScroll: true });
          }}
        />
      )}
    </div>
  );
}
export default function Opportunities() {
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState("All");
  const [type, setType] = useState("");
  const [choice, setChoice] = useState(roles[0]);
  const input = useRef<HTMLInputElement>(null);
  const matches = roles.filter(
    (role) =>
      (department === "All" || role.department === department) &&
      (!type || role.type === type) &&
      [
        role.title,
        role.department,
        role.overview,
        ...role.skills,
        ...role.learning,
        ...role.responsibilities,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  const selected = matches.includes(choice) ? choice : matches[0];
  const filtered = query || type || department !== "All";
  function view(role: Role) {
    setChoice(role);
    requestAnimationFrame(() => {
      const panel = document.getElementById("role-details");
      panel?.focus({ preventScroll: true });
      panel?.scrollIntoView({
        block: matchMedia("(max-width: 1024px)").matches ? "start" : "nearest",
      });
    });
  }
  return (
    <section id="opportunities">
      <h2>Explore Opportunities</h2>
      <p className="cr-notice">Demo roles — For assessment purposes only.</p>
      <div className="cr-toolbar">
        <div className="cr-search">
          <Search size={19} aria-hidden />
          <input
            type="search"
            ref={input}
            aria-label="Search roles, keywords or skills"
            placeholder="Search roles, keywords or skills..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button
              aria-label="Clear search"
              onClick={() => {
                setQuery("");
                input.current?.focus();
              }}
            >
              <X size={18} />
            </button>
          )}
        </div>
        <div role="group" aria-label="Department" className="cr-filters">
          {["All", ...departments].map((name) => (
            <button
              key={name}
              aria-pressed={department === name}
              onClick={() => setDepartment(name)}
            >
              {name}
            </button>
          ))}
        </div>
        <select
          aria-label="Role type"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="">All Role Types</option>
          {roleTypes.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <div className="cr-row cr-count">
        <span role="status">
          {matches.length} demo {matches.length === 1 ? "role" : "roles"}
        </span>
        {filtered && (
          <button
            onClick={() => {
              setQuery("");
              setDepartment("All");
              setType("");
              input.current?.focus();
            }}
          >
            Reset filters
          </button>
        )}
      </div>
      {selected ? (
        <div className="cr-grid">
          <div className="cr-list">
            {matches.map((role) => (
              <article key={role.title} className="cr-job sv-panel cr-fade">
                <RoleHeading role={role} />
                <button
                  aria-label={"View Role · " + role.title}
                  aria-controls="role-details"
                  aria-current={role === selected ? "true" : undefined}
                  onClick={() => view(role)}
                >
                  View Role <ArrowRight size={17} aria-hidden />
                </button>
              </article>
            ))}
          </div>
          <Details role={selected} />
        </div>
      ) : (
        <div className="sv-panel cr-empty">
          <h3>No matching demo roles.</h3>
          <p>Try a different keyword or reset your filters.</p>
        </div>
      )}
    </section>
  );
}
