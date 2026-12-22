import { Artwork } from "./Artwork";
import { motion, useScroll, useTransform } from "framer-motion";
import { Zap, Layers, Headset, ArrowUpRight } from "lucide-react";

export function Bubbles() {
  return (
    <div className="bubbles" aria-hidden>
      {Array.from({ length: 24 }, (_, i) => (
        <i
          key={i}
          style={{
            left: ((i * 43) % 100) + "%",
            bottom: ((i * 17) % 80) + "%",
            width: 4 + ((i * 7) % 15),
            animationDelay: -i * 0.83 + "s",
            animationDuration: 8 + (i % 10) + "s",
          }}
        />
      ))}
    </div>
  );
}
export function Wave({ variant }: { variant: string }) {
  const id = "gradient-" + variant;
  const sparse =
    matchMedia("(max-width:740px)").matches ||
    document.documentElement.classList.contains("lite");
  const warm = ["gold", "spark"].includes(variant);
  return (
    <div aria-hidden className={"wave " + variant}>
      <svg viewBox="0 0 1440 210" preserveAspectRatio="none">
        <defs>
          <linearGradient id={id}>
            <stop stopColor={warm ? "#ff9020" : "#009bc9"} stopOpacity=".05" />
            <stop offset=".28" stopColor={warm ? "#ff8321" : "#24daff"} />
            <stop
              offset=".57"
              stopColor={warm ? "#ff7321" : "#009ccd"}
              stopOpacity=".47"
            />
            {variant === "crest" && <stop offset=".76" stopColor="#ff9b3b" />}
            <stop offset=".85" stopColor={warm ? "#ffac46" : "#80f6ff"} />
            <stop offset="1" stopColor="#fff" />
          </linearGradient>
        </defs>
        {Array.from({ length: sparse ? 15 : 29 }, (_, index) => {
          const i = sparse ? index * 2 : index;
          const d =
            variant === "seabed"
              ? `M0 ${92 + i * 2} C280 ${-45 + i * 5} 420 ${217 - i * 4} 715 ${121 + i * 0.7} S1120 ${25 + i * 5} 1440 ${132 - i * 2}`
              : variant === "surf"
                ? `M0 ${95 + i * 2} Q200 ${45 + i * 4} 420 78 T860 70 T1440 ${80 + i * 3}`
                : variant === "floor"
                  ? `M0 120 Q200 ${10 + i * 5} 480 146 T1050 140 T1440 ${60 + i * 3}`
                  : warm
                    ? `M0 90 Q300 ${100 - i * 3} 740 105 T1440 ${i * 3}`
                    : `M0 ${64 + i * 2} C320 ${268 - i * 4} 466 ${84 + i * 4} 680 119 S1000 ${166 + i * 3} 1160 ${90 + i * 0.6} S1360 ${i * 4 - 12} 1440 ${12 + i * 4}`;
          return (
            <path
              key={i}
              d={d}
              stroke={"url(#" + id + ")"}
              strokeWidth={i === 0 ? 2.4 : 1.15}
              fill="none"
              opacity={i === 0 ? 1 : 0.56 - i * 0.012}
            />
          );
        })}
      </svg>
    </div>
  );
}
export function Hero({ lite }: { lite: boolean }) {
  const { scrollY } = useScroll(),
    y = useTransform(scrollY, [0, 900], [0, lite ? 0 : 96]),
    drift = useTransform(scrollY, [0, 900], [0, lite ? 0 : 43]);
  const enter = (i: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.68, delay: i * 0.09 },
  });
  return (
    <section id="home" data-page="Home">
      <div className="water night" />
      <div className="water day" />
      <img
        srcSet={`${import.meta.env.BASE_URL}reef-mobile.webp 380w, ${import.meta.env.BASE_URL}reef.webp 800w`}
        sizes="(max-width:740px) 30vw, 32vw"
        src={`${import.meta.env.BASE_URL}reef.webp`}
        className="headland"
        alt=""
      />
      <div className="rays" />
      <div className="wrap relative">
        <div className="intro">
          <div className="eyebrow">Technology × Design × Innovation</div>
          <h1>
            <motion.span {...enter(0)}>Building Digital</motion.span>
            <motion.span {...enter(1)}>Solutions That</motion.span>
            <motion.span {...enter(2)}>
              Create <em>Real Impact</em>
            </motion.span>
          </h1>
          <motion.p {...enter(3)}>
            We’re a technology studio crafting modern, scalable and AI-powered
            solutions for startups, enterprises and growing businesses.
          </motion.p>
          <motion.div {...enter(4)} className="actions flex gap-5">
            <a className="btn" href="#contact">
              Start a Project <ArrowUpRight />
            </a>
            <a href="#services" className="btn outline-btn">
              Our Services
            </a>
          </motion.div>
          <motion.div {...enter(5)} className="values flex">
            <span>
              <Zap fill="currentColor" />
              Fast Delivery
            </span>
            <span>
              <Layers />
              Scalable &amp; Secure
            </span>
            <span>
              <Headset />
              Reliable Support
            </span>
          </motion.div>
        </div>
        <motion.div className="scene night" style={{ y }}>
          <Artwork light={false}>
            <img
              className="far"
              src={`${import.meta.env.BASE_URL}jelly-small.webp`}
              alt=""
            />
            <picture>
              <source
                media="(max-width:740px)"
                srcSet={import.meta.env.BASE_URL + "jelly-mobile.webp"}
              />
              <img
                width="1254"
                height="1254"
                className="jelly"
                src={`${import.meta.env.BASE_URL}jelly.webp`}
                fetchPriority="high"
                alt="Translucent blue jellyfish with a luminous orange core and trailing tentacles"
              />
            </picture>
            <Bubbles />
          </Artwork>
        </motion.div>
        <motion.div className="scene day" style={{ y }}>
          <Artwork light={true}>
            <img
              className="far"
              src={`${import.meta.env.BASE_URL}sunfish-small.webp`}
              alt=""
            />
            <picture>
              <source
                media="(max-width:740px)"
                srcSet={import.meta.env.BASE_URL + "sunfish-mobile.webp"}
              />
              <img
                width="1254"
                height="1254"
                className="jelly"
                fetchPriority="high"
                src={`${import.meta.env.BASE_URL}sunfish.webp`}
                alt="Translucent jellyfish with a luminous orange core and trailing tentacles"
              />
            </picture>
            <Bubbles />
          </Artwork>
        </motion.div>
      </div>
      <motion.div className="tide" style={{ y: drift }}>
        <Wave variant="crest" />
        <Wave variant="foam" />
      </motion.div>
    </section>
  );
}
