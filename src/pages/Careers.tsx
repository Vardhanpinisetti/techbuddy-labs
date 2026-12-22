import {
  ArrowRight,
  BookOpen,
  Users,
  Code2,
  Lightbulb,
  FileText,
  ClipboardCheck,
  MessagesSquare,
  Send,
} from "lucide-react";
import { OceanHero, OceanCTA, FAQ, Process } from "../components/OceanSections";
import Opportunities from "../components/careers/Opportunities";
import { recruitmentFAQs } from "../data/careers";
import "../careers.css";

const values = [
  [
    BookOpen,
    "Keep Learning",
    "Explore new technologies and develop practical skills.",
  ],
  [
    Users,
    "Work Together",
    "Share ideas, collaborate and solve challenges together.",
  ],
  [
    Code2,
    "Build Meaningfully",
    "Create thoughtful digital solutions for practical problems.",
  ],
  [
    Lightbulb,
    "Embrace Innovation",
    "Explore new approaches and transform ideas into solutions.",
  ],
] as const;
const stages = [
  [
    FileText,
    "Application",
    "Explore a suitable role and complete the demo application.",
  ],
  [
    ClipboardCheck,
    "Review",
    "A typical recruitment process reviews role alignment and relevant skills.",
  ],
  [
    MessagesSquare,
    "Technical Discussion",
    "A technical conversation may explore your approach, knowledge and problem-solving ability.",
  ],
  [
    Send,
    "Decision",
    "Candidates are informed of the recruitment outcome through the appropriate official channels.",
  ],
] as const;
function Explore() {
  return (
    <a href="#opportunities" className="btn">
      Explore Opportunities <ArrowRight />
    </a>
  );
}
export default function Careers() {
  return (
    <div className="sv careers">
      <OceanHero>
        <div className="eyebrow">TechBuddy Labs Careers</div>
        <h1>
          Build Your <br />
          <em>Future</em> With Us
        </h1>
        <p>
          Explore meaningful work, grow your skills and help build thoughtful
          digital products.
        </p>
        <div className="sv-actions">
          <Explore />
          <a href="#hiring" className="btn outline-btn">
            Our Hiring Process
          </a>
        </div>
      </OceanHero>
      <div className="sv-body">
        <section>
          <h2>Why Join Us?</h2>
          <p>
            A place to explore ideas, develop skills and contribute to
            meaningful digital solutions.
          </p>
          <div className="cr-values">
            {values.map(([Icon, title, copy]) => (
              <div className="sv-panel" key={title}>
                <Icon aria-hidden size={30} />
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            ))}
          </div>
        </section>
        <Opportunities />
        <section id="hiring">
          <h2>Our Hiring Process</h2>
          <p>An illustrative hiring journey for this website concept.</p>
          <Process stages={stages} />
        </section>
        <FAQ title="Recruitment FAQs" questions={recruitmentFAQs} />
      </div>
      <OceanCTA>
        <h2>
          Ready for Your <em>Next Chapter</em>?
        </h2>
        <p>
          Explore the demo opportunities and discover how a modern recruitment
          experience could work.
        </p>
        <Explore />
      </OceanCTA>
    </div>
  );
}
