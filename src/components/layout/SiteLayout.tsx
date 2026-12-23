import { information } from "../../data/information";
import { Suspense, useState, useEffect, useRef } from "react";
import JellyAssistant from "../chatbot/JellyAssistant";
import { Outlet, useLocation } from "react-router";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { links } from "./links";

// Run after the lazy route has mounted, so its heading and anchors exist.
function PublicContent() {
  // Keep unfinished inquiry fields in memory only during public navigation.
  const draft = useState<Record<string, string>>({});
  const location = useLocation();
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          entry.target.classList.toggle("asleep", !entry.isIntersecting);
      },
      { rootMargin: "80px" },
    );
    document
      .querySelectorAll("main section, main .card")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [location.pathname]);
  useEffect(() => {
    const path = location.pathname.replace(/\/$/, "") || "/";
    const name =
      [...links, ...information].find(([, to]) => to === path)?.[0] ??
      "404 — Lost at Sea";
    document.title =
      path === "/"
        ? "TechBuddy Labs — Digital Product Studio"
        : name + " | TechBuddy Labs";
    const anchorId = location.hash.slice(1);
    const anchor = anchorId ? document.getElementById(anchorId) : null;
    const heading =
      anchor?.querySelector("h2") ??
      anchor ??
      document.querySelector("main h1");
    if (
      heading instanceof HTMLElement &&
      (location.key !== "default" || anchor)
    ) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
    if (anchor) anchor.scrollIntoView({ block: "start" });
    else if (location.key !== "default")
      window.scrollTo({ top: 0, behavior: "instant" });
  }, [location]);
  const brief = useRef("");
  return (
    <>
      <Outlet context={[...draft, brief]} />
      <JellyAssistant
        onBrief={(value) => {
          brief.current = value;
        }}
      />
    </>
  );
}

export default function SiteLayout() {
  return (
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only fixed z-50 bg-black text-white"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="content" tabIndex={-1}>
        <Suspense
          fallback={
            <div className="route-loading" role="status">
              Loading…
            </div>
          }
        >
          <PublicContent />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
