import { Artwork } from "../Artwork";
import { useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { ChevronDown, type LucideIcon } from "lucide-react";
import { Bubbles, Wave } from "../Ocean";
import "../service-page.css";
const base = import.meta.env.BASE_URL;
export function Environment() {
  return (
    <>
      <div className="water night" />
      <div className="water day" />
      <div className="rays" />
      <Bubbles />
      {["west", "east"].map((side) => (
        <img
          key={side}
          className={"shore " + side}
          alt=""
          src={base + "reef-mobile.webp"}
        />
      ))}
    </>
  );
}
export function OceanHero({ children }: { children: ReactNode }) {
  return (
    <section className="sv-hero">
      <Environment />
      <div className="wrap">
        <div className="sv-intro">{children}</div>
        <div className="sv-scene" aria-hidden>
          {["jelly", "sunfish"].map((asset, i) => (
            <Artwork key={asset} light={i === 1}>
              <picture className={i ? "day" : "night"}>
                <source
                  media="(max-width:740px)"
                  srcSet={base + asset + "-mobile.webp"}
                />
                <img
                  width="1254"
                  height="1254"
                  className="jelly"
                  alt=""
                  src={base + asset + ".webp"}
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
export function FAQ({
  title,
  questions,
}: {
  title: string;
  questions: readonly (readonly [string, string])[];
}) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="sv-faq">
      <h2>{title}</h2>
      {questions.map(([q, a], i) => (
        <div className="sv-panel" key={q}>
          <h3>
            <button
              aria-expanded={open === i}
              aria-controls={"sv-answer-" + i}
              onClick={() => setOpen(open === i ? null : i)}
            >
              {q}
              <ChevronDown aria-hidden size={20} />
            </button>
          </h3>
          <div id={"sv-answer-" + i} aria-hidden={open !== i}>
            <p>{a}</p>
          </div>
        </div>
      ))}
    </section>
  );
}

export function Process({
  stages,
}: {
  stages: readonly (readonly [LucideIcon, string, string])[];
}) {
  return (
    <ol className="sv-process">
      {stages.map(([Icon, name, copy], i) => (
        <motion.li
          className="sv-panel"
          key={name}
          initial={{ opacity: 0.4, y: 6 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.07, duration: 0.38 }}
        >
          <Icon aria-hidden />
          <div>
            <h3>
              <small>0{i + 1}</small> {name}
            </h3>
            <p>{copy}</p>
          </div>
        </motion.li>
      ))}
    </ol>
  );
}
export function OceanCTA({ children }: { children: ReactNode }) {
  return (
    <section className="sv-final">
      <Environment />
      <div className="tide">
        <Wave variant="surf" />
      </div>
      <div className="wrap">{children}</div>
    </section>
  );
}
