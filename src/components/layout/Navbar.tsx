import { useRef, useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { Brand, ThemeToggle } from "../../Identity";
import { links } from "./links";
export default function Navbar() {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/$/, "") || "/";
  const [open, toggle] = useState(false),
    [section, select] = useState("Home"),
    [fixed, fix] = useState(false);
  const active =
    path === "/" ? section : links.find(([, to]) => to === path)?.[0];
  const trigger = useRef<HTMLButtonElement>(null);
  const navigation = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    const breakpoint = matchMedia("(max-width: 960px)");
    const close = () => toggle(false);
    function outside(event: PointerEvent) {
      const target = event.target as Node;
      if (
        !trigger.current?.contains(target) &&
        !navigation.current?.contains(target)
      )
        close();
    }
    breakpoint.addEventListener("change", close);
    document.addEventListener("pointerdown", outside);
    return () => {
      breakpoint.removeEventListener("change", close);
      document.removeEventListener("pointerdown", outside);
    };
  }, [open]);
  useEffect(() => {
    const sections = document.querySelectorAll("main section[data-page]");
    const tracker = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting && !atBottom())
            select(entry.target.getAttribute("data-page")!);
        }),
      { rootMargin: "-20% 0px -55%" },
    );
    sections.forEach((el) => {
      tracker.observe(el);
    });
    function atBottom() {
      return (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2
      );
    }
    function scroll() {
      fix(window.scrollY > 16);
      if (path === "/") {
        if (atBottom()) select("Contact");
        else if (window.scrollY < 16) select("Home");
      }
    }
    scroll();
    window.addEventListener("scroll", scroll);
    return () => {
      tracker.disconnect();
      window.removeEventListener("scroll", scroll);
    };
  }, [path]);
  return (
    <header
      className={fixed || open ? "solid" : ""}
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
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
        <button
          ref={trigger}
          className="mobile"
          aria-expanded={open}
          aria-controls="navigation"
          aria-label="Toggle navigation"
          onClick={(event) => {
            toggle(!open);
            if (!open && event.detail === 0) {
              requestAnimationFrame(() =>
                navigation.current?.querySelector("a")?.focus(),
              );
            }
          }}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          ref={navigation}
          aria-label="Main"
          id="navigation"
          className={open ? "expanded" : ""}
        >
          {links.map(([l, to]) => (
            <Link
              key={l}
              aria-current={
                active === l
                  ? path === "/" && l !== "Home"
                    ? "location"
                    : "page"
                  : undefined
              }
              to={to}
            >
              {l}
              {active === l && <motion.i layoutId="line" />}
            </Link>
          ))}
          <Link to="/login">Log In</Link>
          <Link className="btn menu-start" to="/#contact">
            Get Started <ArrowUpRight />
          </Link>
        </nav>
        <div className="flex items-center gap-6">
          <ThemeToggle />
          <Link className="btn start" to="/#contact">
            Get Started <ArrowUpRight />
          </Link>
        </div>
      </div>
    </header>
  );
}
