import { Artwork } from "../Artwork";
import { Link } from "react-router";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Compass,
  Eye,
  Lightbulb,
  Gem,
  ChartNoAxesColumnIncreasing,
  ShieldCheck,
  Code2,
  PenTool,
  Workflow,
  Layers,
  Search,
  Map,
  Rocket,
  type LucideIcon,
} from "lucide-react";
import { OceanHero, OceanCTA, Process } from "../components/OceanSections";
import ProjectShowcase from "../components/ProjectShowcase";
import "../about.css";

type Feature = readonly [LucideIcon, string, string];
const purpose = [
  [
    Compass,
    "Mission",
    "To create useful, accessible and scalable digital solutions that address practical challenges and deliver meaningful user experiences.",
  ],
  [
    Eye,
    "Vision",
    "To explore innovative technology and make digital experiences more effective, approachable and valuable for people and businesses.",
  ],
] as const;
const values = [
  [
    Lightbulb,
    "Innovation",
    "Explore ideas and develop practical digital solutions.",
  ],
  [
    Gem,
    "Quality",
    "Focus on thoughtful design, maintainable code and reliable user experiences.",
  ],
  [
    ChartNoAxesColumnIncreasing,
    "Scalability",
    "Design systems that can adapt to changing needs.",
  ],
  [
    ShieldCheck,
    "Reliability",
    "Prioritize dependable functionality and consistent engineering practices.",
  ],
] as const;
const disciplines = [
  [
    Code2,
    "Web Engineering",
    "Responsive interfaces, web applications and maintainable frontend development.",
  ],
  [
    PenTool,
    "Experience Design",
    "User journeys, visual design, accessibility and interactive prototypes.",
  ],
  [
    Workflow,
    "AI & Automation",
    "Intelligent workflows, practical automation and technology integrations.",
  ],
  [
    Layers,
    "Product Development",
    "Software architecture, application development and collaborative solution delivery.",
  ],
] as const;
const stages = [
  [Search, "Discover", "Understand goals, users and requirements."],
  [Map, "Plan", "Define the scope, architecture and design approach."],
  [Code2, "Build", "Develop and refine a practical digital solution."],
  [Rocket, "Deliver", "Review, test and prepare the solution for delivery."],
] as const;

function Features({
  title,
  note,
  items,
}: {
  title: string;
  note?: string;
  items: readonly Feature[];
}) {
  const reduce = useReducedMotion();
  return (
    <section>
      <h2>{title}</h2>
      {note && <p>{note}</p>}
      <div className="ab-features">
        {items.map(([Icon, name, copy], i) => (
          <motion.div
            className="sv-panel"
            key={name}
            initial={reduce ? false : { opacity: 0.65, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: i * 0.06 }}
          >
            <Icon aria-hidden size={30} />
            <h3>{name}</h3>
            <p>{copy}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default function About() {
  return (
    <div className="sv about-page">
      <OceanHero>
        <div className="eyebrow">About TechBuddy Labs</div>
        <h1>
          From Vision <br />
          to <em>Reality</em>
        </h1>
        <p>
          We bring design, technology and innovation together to create
          thoughtful digital solutions.
        </p>
        <div className="sv-actions">
          <a className="btn" href="#work">
            Explore Our Work <ArrowRight />
          </a>
          <Link className="btn outline-btn" to="/services">
            Our Services
          </Link>
        </div>
      </OceanHero>
      <div className="sv-body">
        <section className="ab-intro">
          <div className="ab-portal">
            {["portal", "sunportal"].map((name, i) => (
              <Artwork key={name} light={i === 1}>
                <img
                  alt=""
                  className={i ? "day" : "night"}
                  src={import.meta.env.BASE_URL + name + ".webp"}
                  srcSet={
                    import.meta.env.BASE_URL +
                    name +
                    "-mobile.webp 740w, " +
                    import.meta.env.BASE_URL +
                    name +
                    ".webp 1100w"
                  }
                  sizes="(max-width:740px) 92vw, 42vw"
                />
              </Artwork>
            ))}
          </div>
          <div>
            <div className="eyebrow">Who We Are</div>
            <h2>Building Technology With Purpose</h2>
            <p>
              TechBuddy Labs is a technology company focused on digital
              services, software development, SaaS platforms and business
              solutions.
            </p>
            <p>
              This website concept brings together thoughtful design, modern
              development practices and interactive digital experiences to
              demonstrate how technology can address practical business
              challenges.
            </p>
          </div>
        </section>
        <Features
          title="Mission & Vision"
          note="Proposed statements for this assessment concept. They do not represent verified company policy."
          items={purpose}
        />
        <Features title="Our Core Values" items={values} />
        <Features
          title="Working Together"
          note="Disciplines that contribute to the development of thoughtful digital products."
          items={disciplines}
        />
        <ProjectShowcase />
        <section>
          <h2>Our Development Approach</h2>
          <p>
            A proposed approach for taking an idea from discovery to delivery.
          </p>
          <Process stages={stages} />
        </section>
      </div>
      <OceanCTA>
        <h2>
          Let’s Build Something Great <em>Together</em>
        </h2>
        <p>
          Explore how design and technology can help turn ideas into practical
          digital experiences.
        </p>
        <div className="sv-actions justify-center">
          <Link className="btn" to="/services">
            Explore Services <ArrowRight />
          </Link>
          <Link className="btn outline-btn" to="/#contact">
            Get in Touch
          </Link>
        </div>
      </OceanCTA>
    </div>
  );
}
