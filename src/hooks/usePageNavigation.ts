import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

const positions = new Map<string, number>();

/**
 * Puts the reader where they expect to be after each navigation: back and forward
 * return to the old scroll position, `/#work` goes to that section, and a new page
 * starts at the top. A change to the query alone, like opening a category in
 * Experience, leaves the page where it is. Focus follows, so keyboard and screen
 * reader users move with the page.
 */
export function usePageNavigation() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const previousPath = useRef<string | null>(null);

  useEffect(() => {
    window.history.scrollRestoration = "manual";
  }, []);

  useLayoutEffect(() => {
    const isSamePage = previousPath.current === location.pathname;
    previousPath.current = location.pathname;

    // Typed addresses all share the key "default", so the address is part of the entry.
    const entry = `${location.key} ${location.pathname}${location.search}`;
    const saved = positions.get(entry);
    const target = location.hash ? document.getElementById(location.hash.slice(1)) : null;

    if (navigationType === "POP" && saved !== undefined) {
      if (!isSamePage) {
        window.scrollTo(0, saved);
      }
    } else if (target) {
      target.scrollIntoView();
      target.focus({ preventScroll: true });
    } else if (!isSamePage) {
      window.scrollTo(0, 0);
      if (navigationType !== "POP") {
        document.querySelector<HTMLElement>("h1")?.focus({ preventScroll: true });
      }
    }

    const remember = () => positions.set(entry, window.scrollY);
    window.addEventListener("scroll", remember, { passive: true });
    return () => window.removeEventListener("scroll", remember);
  }, [location, navigationType]);
}
