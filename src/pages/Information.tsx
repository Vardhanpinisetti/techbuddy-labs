import { useState } from "react";
import { Link } from "react-router";
import { ArrowRight, Search } from "lucide-react";
import { OceanHero, FAQ } from "../components/OceanSections";
import { information, type InfoPath } from "../data/information";
import "./information.css";

type Entry = [string, string];
const pages: Record<InfoPath, [string, ...Entry[]]> = {
  "/privacy-policy": [
    "What stays in your browser and what leaves it when you explore this assessment.",
    [
      "Use sample details",
      "The public login, signup, recovery, contact and Careers forms simulate their results in the browser. They do not send your entries to a recruiter or create accounts. Never enter real credentials, private documents or customer data.",
    ],
    [
      "Conversations and drafts",
      "Lumi matches questions to site content locally. Messages and the contact draft stay in page memory. Minimizing keeps the conversation available. Clearing the chat removes the conversation but leaves any text you already added to the contact form. Reload to discard the draft.",
    ],
    [
      "Hosting and external links",
      "GitHub Pages serves the public files and may log requests, including IP addresses. Choosing WhatsApp opens its own site in another tab without a recipient or message. External sites have their own privacy practices.",
    ],
    [
      "Separate local demo",
      "The connected version sends demo login details to the local API. It uses server-side sessions and stores fictional accounts, password hashes and project updates in SQLite. Use only the locally initialized demo accounts.",
    ],
  ],
  "/terms-of-service": [
    "A guide to using this assessment prototype. These sample terms do not establish a commercial agreement.",
    [
      "Explore with sample data",
      "Try the sample courses, compare services and practice an application. Keep private information out of the forms and use only accounts assigned to you for the local security exercise.",
    ],
    [
      "What a confirmation means",
      "Completing a form illustrates a user journey. It does not place an order, book work, submit a job application or enroll you in a course. No payment is collected.",
    ],
    [
      "Respect the demo",
      "Do not attempt to access someone else’s data or disrupt the site. If something unexpected happens, follow the Security Policy guidance before sharing any details.",
    ],
  ],
  "/cookie-policy": [
    "How the demo remembers your preferences, progress and session.",
    [
      "Local storage",
      "The theme key remembers light or dark mode. techbuddy.academy.v1 saves the chosen course and completed lesson identifiers in this browser across visits. Use Reset Progress in My Learning to reset the selected course.",
    ],
    [
      "Session storage",
      "The jellish.welcome.handled flag remembers that you dismissed Lumi or opened the chat during this tab session. It contains no chat transcript. The motion toggle applies to the current page session.",
    ],
    [
      "Cookies and tracking",
      "The static app does not set a login cookie or include advertising or analytics trackers. The separate connected demo uses an HttpOnly session cookie for sign-in and CSRF protection. Session data stays on the server.",
    ],
    [
      "Your controls",
      "You can block or clear storage in browser settings. Clearing site data may remove preferences and progress for other pages on the same origin. Blocking cookies prevents connected sign-in.",
    ],
  ],
  "/disclaimer": [
    "This independently developed assessment demonstrates possible website features.",
    [
      "Examples, not offers",
      "The roles, learning catalogue and business workflow concept are illustrative. They do not represent verified vacancies, accredited courses or customer results. Mission and vision statements are proposals.",
    ],
    [
      "Guidance and messages",
      "Lumi AI is a website-aware conversational assistant that uses local rules and curated replies. It does not run a generative model or connect to a human agent. WhatsApp opens a general destination without an assigned business number.",
    ],
    [
      "Local security exercise",
      "The connected demo uses fictional businesses and restricted example projects. It illustrates selected controls and is unsuitable for real customer information.",
    ],
  ],
  "/accessibility": [
    "Ways to navigate, read and reduce motion across the website.",
    [
      "Use the keyboard",
      "Press Tab to reach Skip to content. Use Enter to follow links and Space or Enter to activate buttons. Escape closes the mobile menu and dialogs. In Services, use the arrow keys to move between capability tabs.",
    ],
    [
      "Adjust the display",
      "Use the header to switch themes or pause decorative motion. The site also responds to your device’s reduced-motion preference. The welcome message remains readable with animation disabled.",
    ],
    [
      "Assessment limits",
      "WCAG 2.2 AA is a design target. Automated checks and keyboard tests cover selected flows. Physical devices and screen-reader combinations still need broader review. This statement is not a certification.",
    ],
    [
      "Describe a barrier",
      "For review, share the page, browser, zoom level, input method and steps with the person who provided this demonstration. Leave personal details out of screenshots. The contact form cannot deliver a report.",
    ],
  ],
  "/security": [
    "The public website is a static demonstration. The security exercise runs separately on a local server.",
    [
      "Sign-in and permissions",
      "Public account screens simulate responses. In connected mode the server verifies demo passwords with Argon2id, checks session expiry and validates business membership and role before project access. Members can read their business’s projects. Administrators can also change their status.",
    ],
    [
      "Responsible disclosure",
      "Stop if you encounter unexpected access. Do not inspect other records, test the public site or publish sensitive details. No dedicated private reporting address has been verified for this prototype.",
    ],
    [
      "What to share",
      "Ask the project owner through your existing assessment channel for a private reporting method. Provide the route, time, demo mode, expected result and a redacted description. Omit tokens, cookies, passwords and private data. The demo contact form cannot send reports.",
    ],
  ],
  "/help": [
    "Find an answer about the demo, your learning progress or website controls.",
    [
      "How do I choose a service?",
      "Open Services, select View Details and compare capabilities. Discuss This Service fills in the contact subject. The form simulates sending.",
    ],
    [
      "Where is my Academy progress?",
      "Choose My Learning in Academy. Completed lessons are saved in local browser storage on this device. Reset Progress clears the selected course.",
    ],
    [
      "Are Careers applications real?",
      "All roles are examples. Use sample details to practice. No application or résumé is sent.",
    ],
    [
      "Why can’t I sign in or reset a password?",
      "Public authentication is simulated. For the connected security demo, use a seeded account on the local server. If your session expires, sign in again. Recovery does not send email.",
    ],
    [
      "Can Lumi or WhatsApp contact the team?",
      "Lumi suggests pages and helps prepare a draft locally. WhatsApp opens its homepage or Web client. No phone number is configured and no message is sent.",
    ],
    [
      "How do I pause animations or change themes?",
      "Use the pause control in the header or enable reduced motion on your device. Choose the sun or moon to switch themes.",
    ],
    [
      "What if a page fails to load?",
      "Check your internet connection and retry. A refresh can clear unsaved drafts. If a link is missing, return Home and use the main navigation.",
    ],
  ],
};

export default function Information({ path }: { path: InfoPath }) {
  const [query, setQuery] = useState("");
  const title = information.find(([, to]) => to === path)![0];
  const [intro, ...entries] = pages[path];
  const help = path === "/help";
  const filtered = entries.filter((entry) =>
    entry.join(" ").toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <div className="sv info">
      <OceanHero>
        <span className="eyebrow">Assessment demo</span>
        <h1>{title}</h1>
        <p>{intro}</p>
        <div className="sv-actions">
          <Link className="btn" to={path + "#guide"}>
            {help ? "Search FAQs" : "Read the guide"}{" "}
            <ArrowRight size={18} aria-hidden />
          </Link>
        </div>
      </OceanHero>
      <div className="wrap info-body" id="guide" tabIndex={-1}>
        {help ? (
          <div>
            <label className="info-search">
              <Search aria-hidden size={21} />
              <input
                type="search"
                aria-label="Search help"
                placeholder="Search help…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <p role="status">
              {filtered.length
                ? filtered.length +
                  " matching " +
                  (filtered.length === 1 ? "answer" : "answers")
                : "No matching answers. Try “Academy” or “password”."}
            </p>
            {query && (
              <button className="info-clear" onClick={() => setQuery("")}>
                Clear search
              </button>
            )}
            <FAQ
              key={query}
              title="Frequently asked questions"
              questions={filtered}
            />
          </div>
        ) : (
          <div>
            {entries.map(([heading, body]) => (
              <section className="sv-panel info-entry" key={heading}>
                <h2>{heading}</h2>
                <p>{body}</p>
              </section>
            ))}
          </div>
        )}
        <nav aria-label="Related guides" className="sv-panel info-links">
          <h2>Explore guides</h2>
          {information
            .filter(([, to]) => to !== path)
            .map(([label, to]) => (
              <Link key={to} to={to}>
                {label}
                <ArrowRight size={16} aria-hidden />
              </Link>
            ))}
        </nav>
      </div>
    </div>
  );
}
