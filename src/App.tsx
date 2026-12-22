import { Artwork } from "./Artwork";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Layers,
  Lightbulb,
  Rocket,
  UsersRound,
  Gem,
  ChartNoAxesColumnIncreasing,
  ShieldCheck,
} from "lucide-react";
import { Hero, Wave, Bubbles } from "./Ocean";
import Contact, { type Inquiry } from "./Contact";
import { services } from "./data/services";
import { ServiceArt, cardPointer } from "./components/ServiceArt";
import { useLocation } from "react-router";
const strengths = [
  [Lightbulb, "Innovation", "Turn ideas into market-ready digital solutions."],
  [Gem, "Quality", "Clean code, thoughtful design and reliable performance."],
  [
    ChartNoAxesColumnIncreasing,
    "Scalability",
    "Solutions that grow with your business.",
  ],
  [ShieldCheck, "Reliability", "Dependable delivery and long-term support."],
] as const;
const highlights = [
  [Rocket, "Product-Focused"],
  [Layers, "Cross-Industry Solutions"],
  [UsersRound, "Client-Centric Approach"],
] as const;
export const reveal = (i = 0) => ({
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.55, delay: i * 0.085 },
});
function Services({ choose }: { choose: (s: string) => void }) {
  return (
    <section id="services" data-page="Services" className="text-center">
      <div className="label">Our Services</div>
      <h2>What We Do</h2>
      <p>
        End-to-end technology services to turn your ideas into scalable,
        high-performance digital products.
      </p>
      <div className="cards grid text-left">
        {services.map(({ id: art, name, summary: copy }, i) => (
          <motion.div key={name} {...reveal(i)}>
            <a
              className="card"
              href="#contact"
              onClick={() => choose(name)}
              {...cardPointer}
            >
              <ServiceArt name={art} />
              <h3>
                {name.slice(0, name.lastIndexOf(" "))}
                <br /> {name.split(" ").pop()}
              </h3>
              <p>{copy}</p>
              <span>
                <ArrowRight />
              </span>
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
function About() {
  return (
    <>
      <section id="about" data-page="About" className="wrap relative">
        <Wave variant="gold" />
        <Wave variant="shoal" />
        <motion.div
          className="portal"
          initial={{ opacity: 0, clipPath: "circle(10% at 65% 50%)" }}
          whileInView={{ opacity: 1, clipPath: "circle(90% at 65% 50%)" }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <svg width="0" height="0">
            <clipPath id="shape" clipPathUnits="objectBoundingBox">
              <path d="M0 .25 C.24 .09 .39 .24 .64 .07 S.95 .09 .94 .4 S1.1 .7 .88 .92 S.58 .77 .29 .93 L0 1Z" />
            </clipPath>
          </svg>
          <Artwork light={false}>
            <img
              className="night"
              srcSet={`${import.meta.env.BASE_URL}portal-mobile.webp 740w, ${import.meta.env.BASE_URL}portal.webp 1100w`}
              sizes="(max-width:740px) 360px, 1024px"
              src={`${import.meta.env.BASE_URL}portal.webp`}
              loading="lazy"
              alt="Glowing ring rising behind an underwater reef of orange coral"
            />
          </Artwork>
          <Artwork light={true}>
            <img
              className="day"
              srcSet={`${import.meta.env.BASE_URL}sunportal-mobile.webp 740w, ${import.meta.env.BASE_URL}sunportal.webp 1100w`}
              sizes="(max-width:740px) 360px, 1024px"
              src={`${import.meta.env.BASE_URL}sunportal.webp`}
              loading="lazy"
              alt="Glowing ring rising behind an underwater reef of orange coral"
            />
          </Artwork>
          <Bubbles />
        </motion.div>
        <Wave variant="pool" />
        <motion.div {...reveal()} className="relative">
          <div className="label">About Us</div>
          <h2>Who We Are</h2>
          <p>
            TechBuddy Labs is a modern technology startup focused on turning
            ideas into powerful digital products. We blend design, technology
            and innovation to help businesses grow, automate and go digital.
          </p>
          <div className="metrics flex">
            {highlights.map(([Icon, text], i) => (
              <motion.strong key={text} {...reveal(i)}>
                <Icon aria-hidden />
                <span>{text}</span>
              </motion.strong>
            ))}
          </div>
        </motion.div>
      </section>
      <section className="wrap benefits text-center" data-page="About">
        <Wave variant="spark" />
        <div className="label">Why Choose Us</div>
        <h2>The TechBuddy Advantage</h2>
        <div className="grid text-left">
          {strengths.map(([Icon, name, copy], i) => (
            <motion.div {...reveal(i)} key={name}>
              <h3 className="flex items-center gap-4">
                <Icon />
                {name}
              </h3>
              <p>{copy}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
export default function App({ lite }: { lite: boolean }) {
  const inquiry = useRef<Inquiry>(null);
  const location = useLocation();
  useEffect(() => {
    if (location.hash !== "#contact") return;
    const id = new URLSearchParams(location.search).get("service");
    const service = services.find((item) => item.id === id);
    if (service) inquiry.current?.selectService(service.name);
  }, [location]);
  return (
    <>
      <Hero lite={lite} />
      <Services choose={(name) => inquiry.current?.selectService(name)} />
      <About />
      <Contact ref={inquiry} />
    </>
  );
}
