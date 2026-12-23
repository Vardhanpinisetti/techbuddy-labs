import { information } from "../../data/information";
import { Link } from "react-router";
import { Linkedin, Github, Instagram, Youtube } from "lucide-react";
import { Brand } from "../../Identity";
import { links } from "./links";
export default function Footer() {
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
          <nav className="footer-guides" aria-label="Help and policies">
            {information.map(([label, path]) => (
              <Link key={path} to={path}>
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
