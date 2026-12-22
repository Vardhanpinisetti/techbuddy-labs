import { useSyncExternalStore, type ReactNode } from "react";
// Mount only the initial theme until the first switch, then keep both for crossfades.
function subscribe(refresh: () => void) {
  window.addEventListener("artwork-ready", refresh, { once: true });
  return () => window.removeEventListener("artwork-ready", refresh);
}
function snapshot() {
  const root = document.documentElement;
  return root.hasAttribute("data-paired") ? "both" : root.dataset.theme;
}
export function Artwork({
  light,
  children,
}: {
  light: boolean;
  children: ReactNode;
}) {
  const theme = useSyncExternalStore(subscribe, snapshot);
  return theme === "both" || light === (theme === "light") ? children : null;
}
