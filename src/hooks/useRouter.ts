import { useCallback, useEffect, useState } from "react";

export type Route =
  | { name: "home"; key: string }
  | { name: "about"; key: string }
  | { name: "work"; key: string }
  | { name: "project"; slug: string; key: string }
  | { name: "contact"; key: string };

export function parseHash(hash: string): Route {
  let clean = hash.replace(/^#/, "");
  if (!clean || clean === "/") return { name: "home", key: "home" };
  if (!clean.startsWith("/")) clean = "/" + clean;
  const [pathPart] = clean.split("?");

  if (pathPart === "/" || pathPart === "/home") return { name: "home", key: "home" };
  if (pathPart === "/about") return { name: "about", key: "about" };
  if (pathPart === "/work") return { name: "work", key: "work" };
  if (pathPart === "/contact") return { name: "contact", key: "contact" };
  if (pathPart.startsWith("/work/")) {
    const slug = pathPart.replace("/work/", "").replace(/\/$/, "");
    return { name: "project", slug, key: "project-" + slug };
  }
  return { name: "home", key: "home" };
}

export function pathFor(route: { name: string; slug?: string }): string {
  switch (route.name) {
    case "home":
      return "#/";
    case "about":
      return "#/about";
    case "work":
      return "#/work";
    case "contact":
      return "#/contact";
    case "project":
      return `#/work/${route.slug ?? ""}`;
    default:
      return "#/";
  }
}

export function useRouter() {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash));

  useEffect(() => {
    const onHash = () => {
      const next = parseHash(window.location.hash);
      setRoute((prev) => {
        if (prev.key !== next.key) {
          window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
        }
        return next;
      });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const navigate = useCallback((path: string) => {
    const target = path.startsWith("#") ? path : `#${path.startsWith("/") ? path : "/" + path}`;
    if (window.location.hash === target) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    window.location.hash = target;
  }, []);

  return { route, navigate };
}
