import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { OceanPage } from "./PagePreview";
export default function NotFound() {
  return (
    <OceanPage>
      <div className="lost">
        <div className="lost-art" aria-hidden>
          {["jelly", "sunfish"].map((name) => (
            <picture key={name} className={name === "jelly" ? "night" : "day"}>
              <source
                media="(max-width:740px)"
                srcSet={import.meta.env.BASE_URL + name + "-mobile.webp"}
              />
              <img
                className="jelly"
                src={import.meta.env.BASE_URL + name + ".webp"}
                alt=""
              />
            </picture>
          ))}
        </div>
        <div>
          <strong>404</strong>
          <h1>
            Lost at <em>Sea?</em>
          </h1>
          <p>We couldn’t find the page you were looking for.</p>
          <div className="flex flex-wrap gap-3">
            <Link className="btn" to="/">
              Back to Home <ArrowUpRight />
            </Link>
            <Link className="btn outline-btn" to="/services">
              Explore Services
            </Link>
          </div>
        </div>
      </div>
    </OceanPage>
  );
}
