import { useState, useRef } from "react";
import { Link, useLocation } from "react-router";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Atom,
  FileCode2,
  Cloud,
  CodeXml,
  Braces,
  Search,
  NotebookText,
  Rocket,
  CircleCheck,
} from "lucide-react";
import {
  Environment,
  OceanHero,
  FAQ,
  Process,
  OceanCTA,
} from "../components/OceanSections";
import { ServiceArt, cardPointer } from "../components/ServiceArt";
import { services } from "../data/services";

function Catalogue() {
  const [selected, select] = useState(() => {
    const id = new URLSearchParams(window.location.search).get("service");
    return Math.max(
      0,
      services.findIndex((item) => item.id === id),
    );
  });
  const tabs = useRef<HTMLDivElement>(null);
  const service = services[selected];
  function activate(index: number, scroll = false) {
    select(index);
    const list = tabs.current;
    list?.querySelectorAll("button")[index]?.focus({ preventScroll: scroll });
    if (scroll) document.getElementById("capabilities")?.scrollIntoView();
  }
  return (
    <>
      <section id="catalogue">
        <h2>Our Digital Services</h2>
        <p>
          A focused set of digital services to help you build, innovate and grow
          with technology.
        </p>
        <div className="cards grid">
          {services.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0.3 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.045 }}
            >
              <a
                className="card"
                href={"?service=" + item.id + "#capabilities"}

                {...cardPointer}
                onClick={(e) => {
                  if (e.ctrlKey || e.metaKey || e.shiftKey) return;
                  e.preventDefault();
                  activate(i, true);
                }}
              >
                <div className="sv-stage">
                  <ServiceArt name={item.id} />
                </div>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <strong>
                  View Details <ArrowRight size={18} />
                </strong>
              </a>
            </motion.div>
          ))}
        </div>
      </section>
      <section id="capabilities">
        <h2>Explore Our Capabilities</h2>
        <p>
          Take a closer look at what each service includes and how it can work
          for your business.
        </p>
        <div
          className="sv-tabs sv-panel"
          role="tablist"
          aria-label="Service capabilities"
          ref={tabs}
        >
          {services.map(({ id, name }, i) => (
            <button
              key={id}
              role="tab"
              id={"tab-" + id}
              aria-controls="service-panel"
              aria-selected={selected === i}
              tabIndex={selected === i ? 0 : -1}
              onClick={() => select(i)}
              onKeyDown={(e) => {
                const count = services.length;
                const target: Record<string, number> = {
                  ArrowRight: (i + 1) % count,
                  ArrowLeft: (i + count - 1) % count,
                  Home: 0,
                  End: count - 1,
                };
                if (Object.hasOwn(target, e.key)) {
                  e.preventDefault();
                  activate(target[e.key]);
                }
              }}
            >
              {name}
            </button>
          ))}
        </div>
        <div
          className="sv-detail sv-panel"
          id="service-panel"
          role="tabpanel"
          tabIndex={0}
          aria-labelledby={"tab-" + service.id}
        >
          <div className="sv-stage" key={service.id}>
            <Environment />
            <ServiceArt name={service.id} />
          </div>
          <div className="sv-description">
            <h3>{service.title}</h3>
            <ul>
              {service.capabilities.map((item) => (
                <li key={item}>
                  <CircleCheck aria-hidden size={19} />
                  {item}
                </li>
              ))}
            </ul>
            <Link className="btn" to={"/?service=" + service.id + "#contact"}>
              Discuss This Service <ArrowRight />
            </Link>
          </div>
        </div>
        <div className="sv-tech sv-panel">
          <h3>Technology Capabilities</h3>
          {(
            [
              [Atom, "React"],
              [Braces, "TypeScript"],
              [FileCode2, "HTML/CSS"],
              [CodeXml, "APIs"],
              [Cloud, "Cloud"],
            ] as const
          ).map(([Icon, label]) => (
            <div key={label}>
              <Icon aria-hidden />
              {label}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
const stages = [
  [Search, "Discover", "Understand goals, requirements and challenges."],
  [NotebookText, "Plan", "Define the approach, scope and solution design."],
  [CodeXml, "Build", "Develop and refine the proposed digital solution."],
  [
    Rocket,
    "Deliver",
    "Review, validate and prepare the solution for handover.",
  ],
] as const;
const questions = [
  [
    "How do we define the scope of a project?",
    "We start with your goals, users and constraints. Together we identify the essential features, agree on deliverables and define how to check that each one works. Scope guides the cost estimate.",
  ],
  [
    "How long does a typical project take?",
    "A single landing page and a platform with several integrations need different schedules. An estimate depends on scope, content readiness, technical dependencies and review time.",
  ],
  [
    "Can multiple services be combined?",
    "Yes. For example, a project can start with a prototype, move into web development and then connect a sign-up form to an automated workflow.",
  ],
  [
    "Can you help improve an existing website?",
    "Yes. Share the areas where visitors run into problems. A review of the current site can help prioritize accessibility, performance and design improvements.",
  ],
  [
    "Is post-launch support available?",
    "Support can be included in the project scope. Maintenance tasks, response times, duration and pricing need to be agreed before launch.",
  ],
] as const;
export default function Services() {
  const { search } = useLocation();
  return (
    <div className="sv">
      <OceanHero>
        <div className="eyebrow">Our Services</div>
        <h1>
          Technology That <br />
          Moves You <em>Forward</em>
        </h1>
        <p>
          From idea to implementation, we help businesses build thoughtful,
          scalable digital solutions.
        </p>
        <div className="sv-actions">
          <a className="btn" href="#catalogue">
            Explore Services <ArrowRight />
          </a>
          <Link className="btn outline-btn" to="/#contact">
            Start a Project
          </Link>
        </div>
      </OceanHero>
      <div className="sv-body">
        <Catalogue key={search} />
        <section>
          <h2>How We Work</h2>
          <p>
            A clear, collaborative process that turns ideas into practical
            digital solutions.
          </p>
          <Process stages={stages} />
        </section>
        <FAQ title="Frequently Asked Questions" questions={questions} />
      </div>
      <OceanCTA>
        <h2>
          Let’s Build Something Great <em>Together</em>
        </h2>
        <p>
          Have a project in mind? Let’s explore how technology can help turn
          your ideas into practical solutions.
        </p>
        <Link to="/#contact" className="btn">
          Start a Project <ArrowRight />
        </Link>
      </OceanCTA>
    </div>
  );
}
