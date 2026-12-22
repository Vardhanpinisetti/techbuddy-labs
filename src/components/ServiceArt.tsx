import { Artwork } from "../Artwork";
import type { PointerEvent } from "react";
import type { Service } from "../data/services";
export function ServiceArt({ name }: { name: Service["id"] }) {
  const layers =
    name === "software-development" ? ["upper", "middle", "lower"] : ["whole"];
  return (
    <div aria-hidden="true" className={"art " + name}>
      <div className="object">
        {layers.map((layer) => (
          <div key={layer} className={"render " + layer}>
            {(["dark", "light"] as const).map((theme) => (
              <Artwork key={theme} light={theme === "light"}>
                <img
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
              </Artwork>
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

export const cardPointer = {
  onPointerEnter(e: PointerEvent<HTMLElement>) {
    if (e.pointerType === "mouse") e.currentTarget.dataset.mouse = "true";
  },
  onPointerLeave(e: PointerEvent<HTMLElement>) {
    delete e.currentTarget.dataset.mouse;
    e.currentTarget.style.removeProperty("--tilt");
  },
  onPointerCancel(e: PointerEvent<HTMLElement>) {
    delete e.currentTarget.dataset.mouse;
  },
  onPointerMove(e: PointerEvent<HTMLElement>) {
    if (e.pointerType !== "mouse") return;
    const el = e.currentTarget,
      b = el.getBoundingClientRect(),
      x = (e.clientX - b.left) / b.width,
      y = (e.clientY - b.top) / b.height;
    el.style.setProperty("--spot", x * 100 + "% " + y * 100 + "%");
    if (document.documentElement.classList.contains("lite")) return;
    el.style.setProperty(
      "--tilt",
      "rotateX(" + (0.5 - y) * 7 + "deg) rotateY(" + (x - 0.5) * 7 + "deg)",
    );
  },
};
