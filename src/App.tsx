import { useEffect, useState, useRef } from "react";
import { Brand, ThemeToggle } from "./Identity";
import { Link } from "react-router";
import { motion } from "framer-motion";
import {
  Menu,
  X,
  ArrowUpRight,
  ArrowRight,
  Layers,
  Lightbulb,
  Rocket,
  UsersRound,
  Gem,
  ChartNoAxesColumnIncreasing,
  ShieldCheck,
  Linkedin,
  Github,
  Instagram,
  Youtube,
} from "lucide-react";
import { Hero, Wave, Bubbles } from "./Ocean";
import Contact from "./Contact";

const links = ["Home", "About", "Services", "Contact"];
function Navbar() {
  const [open, toggle] = useState(false),
    [active, select] = useState("Home"),
    [fixed, fix] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const sections = document.querySelectorAll("main section");
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          entry.target.classList.toggle("asleep", !entry.isIntersecting);
        }),
      { rootMargin: "80px" },
    );
    const tracker = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting)
            select(entry.target.getAttribute("data-page")!);
        }),
      { rootMargin: "-20% 0px -55%" },
    );
    sections.forEach((el) => {
      observer.observe(el);
      tracker.observe(el);
    });
    function scroll() {
      fix(window.scrollY > 16);
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2
      )
        select("Contact");
    }
    scroll();
    window.addEventListener("scroll", scroll);
    return () => {
      observer.disconnect();
      tracker.disconnect();
      window.removeEventListener("scroll", scroll);
    };
  }, []);
  return (
    <header
      className={fixed || open ? "solid" : ""}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          toggle(false);
          trigger.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) toggle(false);
      }}
    >
      <div
        className="wrap flex items-center justify-between"
        onClick={(e) => {
          if ((e.target as Element).closest("a")) toggle(false);
        }}
      >
        <Brand />
        <nav
          aria-label="Main"
          id="navigation"
          className={open ? "expanded" : ""}
        >
          {links.map((l) => (
            <a
              key={l}
              aria-current={active === l ? "location" : undefined}
              href={"#" + l.toLowerCase()}
            >
              {l}
              {active === l && <motion.i layoutId="line" />}
            </a>
          ))}
          <Link to="/login">Log In</Link>
        </nav>
        <div className="flex items-center gap-6">
          <ThemeToggle />
          <a className="btn start" href="#contact">
            Get Started <ArrowUpRight />
          </a>
          <button
            ref={trigger}
            className="mobile"
            aria-expanded={open}
            aria-controls="navigation"
            aria-label="Toggle navigation"
            onClick={() => toggle(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
const services = [
  [
    "web-development",
    "Web Development",
    "Build fast, responsive and scalable web applications tailored to your business.",
  ],
  [
    "ai-automation",
    "AI & Automation",
    "Leverage AI to automate workflows, boost efficiency and unlock new growth opportunities.",
  ],
  [
    "ui-ux-design",
    "UI/UX Design",
    "Create intuitive, user-centric designs that deliver exceptional digital experiences.",
  ],
  [
    "software-development",
    "Software Development",
    "Design and develop reliable, maintainable and future-ready software solutions.",
  ],
  [
    "digital-solutions",
    "Digital Solutions",
    "Build custom digital products that solve real business challenges and deliver meaningful results.",
  ],
] as const;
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
type ServiceName = (typeof services)[number][0];
function ServiceArt({ name }: { name: ServiceName }) {
  const layers =
    name === "software-development" ? ["upper", "middle", "lower"] : ["whole"];
  return (
    <div aria-hidden="true" className={"art " + name}>
      <div className="object">
        {layers.map((layer) => (
          <div key={layer} className={"render " + layer}>
            {(["dark", "light"] as const).map((theme) => (
              <img
                key={theme}
                className={theme === "dark" ? "night" : "day"}
                src={
                  import.meta.env.BASE_URL +
                  "assets/services/" +
                  theme +
                  "/" +
                  name +
                  ".webp"
                }
                width={480}
                height={360}
                loading="lazy"
                decoding="async"
                alt=""
              />
            ))}
          </div>
        ))}
        <i className="shine" />
        {name === "ai-automation" && <i className="signal" />}
        {name === "ui-ux-design" && (
          <svg className="anchors" viewBox="0 0 160 120">
            <path d="M36 70 Q39 50 60 31 Q101 0 126 28 Q131 42 125 62 Q114 91 82 98" />
            {[
              [36, 70],
              [60, 31],
              [125, 62],
              [82, 98],
            ].map(([cx, cy]) => (
              <circle key={cx} cx={cx} cy={cy} r="3" />
            ))}
          </svg>
        )}
      </div>
    </div>
  );
}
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
        {services.map(([art, name, copy], i) => (
          <motion.div key={name} {...reveal(i)}>
            <a
              className="card"
              href="#contact"
              onClick={() => choose(name)}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse")
                  e.currentTarget.dataset.mouse = "true";
              }}
              onPointerLeave={(e) => {
                delete e.currentTarget.dataset.mouse;
                e.currentTarget.style.removeProperty("--tilt");
              }}
              onPointerCancel={(e) => {
                delete e.currentTarget.dataset.mouse;
              }}
              onPointerMove={(e) => {
                if (e.pointerType !== "mouse") return;
                const el = e.currentTarget,
                  b = el.getBoundingClientRect(),
                  x = (e.clientX - b.left) / b.width,
                  y = (e.clientY - b.top) / b.height;
                el.style.setProperty("--spot", x * 100 + "% " + y * 100 + "%");
                if (document.documentElement.classList.contains("lite")) return;
                el.style.setProperty(
                  "--tilt",
                  "rotateX(" +
                    (0.5 - y) * 7 +
                    "deg) rotateY(" +
                    (x - 0.5) * 7 +
                    "deg)",
                );
              }}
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
          <img
            className="night"
            srcSet={`${import.meta.env.BASE_URL}portal-mobile.webp 740w, ${import.meta.env.BASE_URL}portal.webp 1100w`}
            sizes="(max-width:740px) 360px, 1024px"
            src={`${import.meta.env.BASE_URL}portal.webp`}
            loading="lazy"
            alt="Glowing ring rising behind an underwater reef of orange coral"
          />
          <img
            className="day"
            srcSet={`${import.meta.env.BASE_URL}sunportal-mobile.webp 740w, ${import.meta.env.BASE_URL}sunportal.webp 1100w`}
            sizes="(max-width:740px) 360px, 1024px"
            src={`${import.meta.env.BASE_URL}sunportal.webp`}
            loading="lazy"
            alt=""
          />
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
function Footer() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [title, set] = useState("");
  return (
    <footer>
      <div className="wrap">
        <div className="foot flex items-center">
          <Brand />
          <small>Building digital products for a smarter tomorrow.</small>
          <nav aria-label="Footer">
            {links.map((l) => (
              <a href={"#" + l.toLowerCase()} key={l}>
                {l}
              </a>
            ))}
          </nav>
          <div className="social flex gap-4">
            {[Linkedin, Github, Instagram, Youtube].map((Icon, i) => {
              const name =
                ["LinkedIn", "GitHub", "Instagram", "YouTube"][i] +
                " (placeholder)";
              return (
                <span key={name} role="img" aria-label={name} title={name}>
                  <Icon />
                </span>
              );
            })}
          </div>
        </div>
        <div className="flex flex-wrap gap-5 items-center">
          <span className="mr-auto">
            © {new Date().getFullYear()} TechBuddy Labs. All rights reserved.
          </span>
          {["Privacy Policy", "Terms of Service"].map((t) => (
            <button
              key={t}
              onClick={() => {
                set(t);
                dialog.current?.showModal();
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      <dialog aria-label={title} ref={dialog}>
        <h3>{title}</h3>
        <p>
          {title.startsWith("Privacy")
            ? "This prototype saves your theme on this device. Contact form entries stay on this page and are never sent."
            : "This website is an interactive preview. Submissions do not create service requests or agreements."}{" "}
          Official {title.toLowerCase()} pending.
        </p>
        <button className="btn" onClick={() => dialog.current?.close()}>
          Close
        </button>
      </dialog>
    </footer>
  );
}
export default function App({ lite }: { lite: boolean }) {
  const [subject, choose] = useState("");
  return (
    <>
      <a
        href="#home"
        className="sr-only focus:not-sr-only fixed z-50 bg-black text-white"
      >
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero lite={lite} />
        <Services choose={choose} />
        <About />
        <Contact subject={subject} choose={choose} />
      </main>
      <Footer />
    </>
  );
}
