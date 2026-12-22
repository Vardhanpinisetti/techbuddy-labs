import { useRef, useState } from "react";
import { Link } from "react-router";
import { Linkedin, Github, Instagram, Youtube } from "lucide-react";
import { Brand } from "../../Identity";
import { links } from "./links";
export default function Footer() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [title, set] = useState("");
  return (
    <footer>
      <div className="wrap">
        <div className="foot flex items-center">
          <Brand />
          <small>Building digital products for a smarter tomorrow.</small>
          <nav aria-label="Footer">
            {links.map(([label, to]) => (
              <Link key={to} to={to}>
                {label}
              </Link>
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
