import { Artwork } from "../Artwork";
import { useState } from "react";
import { ArrowRight, BookOpen, Blocks, Compass, Plus } from "lucide-react";
import { motion } from "framer-motion";
import { Bubbles, Wave } from "../Ocean";
import Catalog from "../components/academy/Catalog";
import {
  Progress,
  CourseDialog,
  type View,
} from "../components/academy/Learning";
import { useLearningProgress } from "../hooks/useLearningProgress";
import "../academy.css";

const base = import.meta.env.BASE_URL;
function Explore() {
  return (
    <a className="btn" href="#courses">
      Explore Courses <ArrowRight />
    </a>
  );
}
function AcademyHero() {
  return (
    <section className="ac-hero">
      <div className="water night" />
      <div className="water day" />
      <div className="rays" />
      <Bubbles />
      <img className="headland" src={base + "reef-mobile.webp"} alt="" />
      <div className="wrap">
        <div className="ac-copy">
          <div className="eyebrow">TechBuddy Labs Academy</div>
          <h1>
            Dive Into
            <br /> Your <em>Future</em>
          </h1>
          <p>
            Build practical technology skills through curated demo courses and
            hands-on learning.
          </p>
          <div className="ac-buttons">
            <Explore />
            <a href="#learning" className="btn outline-btn">
              <BookOpen /> My Learning
            </a>
          </div>
        </div>
        <div className="ac-visual" aria-hidden="true">
          {["jelly", "sunfish"].map((name) => (
            <Artwork key={name} light={name === "sunfish"}>
              <picture className={name === "jelly" ? "night" : "day"}>
                <source
                  media="(max-width:740px)"
                  srcSet={base + name + "-mobile.webp"}
                />
                <img
                  width="1254"
                  height="1254"
                  alt=""
                  className="jelly"
                  src={base + name + ".webp"}
                />
              </picture>
            </Artwork>
          ))}
        </div>
      </div>
      <div className="tide">
        <Wave variant="crest" />
      </div>
    </section>
  );
}
const steps = [
  [
    BookOpen,
    "Learn",
    "Build a strong foundation through practical educational content.",
  ],
  [Blocks, "Build", "Apply concepts through exercises and small projects."],
  [Compass, "Apply", "Use your skills to solve real-world problems."],
] as const;
const questions = [
  [
    "What is TechBuddy Labs Academy?",
    "It’s a learning demo with six short technology courses. Each lesson pairs a concept with an exercise you can try on your own.",
  ],
  [
    "Are these real enrollment courses?",
    "No. You can explore all the sample lessons without enrolling, signing in or paying.",
  ],
  [
    "Do I need prior experience?",
    "Start with a beginner course if you’re new to the topic. The intermediate courses assume some familiarity with code and web applications.",
  ],
  [
    "How is my learning progress stored?",
    "This browser saves your selected course and completed lesson IDs locally. Progress doesn’t sync between devices. Clearing site data removes it, and Reset Progress clears only the current course.",
  ],
  [
    "Does course completion provide a certificate?",
    "No. Completion tracks your practice in this demo. It does not award a certificate, academic credit or professional qualification.",
  ],
];
function FAQ() {
  const [active, set] = useState<number | null>(null);
  return (
    <section className="wrap ac-block ac-faq">
      <h2>Frequently Asked Questions</h2>
      {questions.map(([q, a], i) => (
        <div key={q}>
          <h3>
            <button
              aria-expanded={active === i}
              aria-controls={"answer-" + i}
              onClick={() => set(active === i ? null : i)}
            >
              {q}
              <Plus />
            </button>
          </h3>
          <div
            className="ac-answer"
            id={"answer-" + i}
            aria-hidden={active !== i}
          >
            <div>
              <p>{a}</p>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
export default function Academy() {
  const learning = useLearningProgress();
  const [view, show] = useState<View | null>(null);
  return (
    <div className="academy">
      <AcademyHero />
      <Catalog
        open={(c) => {
          learning.select(c);
          show("overview");
        }}
      />
      <Progress learning={learning} show={show} />
      <section className="wrap ac-block ac-path">
        <h2>Your Learning Pathway</h2>
        <ol>
          {steps.map(([Icon, name, text], i) => (
            <motion.li
              key={name}
              className="ac-panel"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.08 * i }}
            >
              <h3>
                <Icon />
                {name}
              </h3>
              <p>{text}</p>
            </motion.li>
          ))}
        </ol>
      </section>
      <FAQ />
      <section className="ac-end ac-block">
        <div className="tide">
          <Wave variant="surf" />
        </div>
        {["west", "east"].map((side) => (
          <img
            key={side}
            src={base + "reef.webp"}
            srcSet={base + "reef-mobile.webp 380w, " + base + "reef.webp 800w"}
            sizes="26vw"
            alt=""
            loading="lazy"
            className={"shore " + side}
          />
        ))}
        <div className="wrap">
          <h2>Ready to Build New Skills?</h2>
          <p>Explore our demo courses and start your learning journey.</p>
          <Explore />
        </div>
      </section>
      {view !== null && (
        <CourseDialog
          view={view}
          learning={learning}
          show={show}
          close={() => show(null)}
        />
      )}
    </div>
  );
}
