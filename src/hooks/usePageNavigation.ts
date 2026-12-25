import { useEffect, useLayoutEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

const positions = new Map<string, number>();

/**
 * Puts the reader where they expect to be after each navigation:
 * back and forward return to the old scroll position, `?section=work` goes to
 * that section, and anything else starts at the top. Focus follows, so
 * keyboard and screen reader users move with the page.
 */
export function usePageNavigation() {
  const location = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    window.history.scrollRestoration = "manual";
  }, []);

  useLayoutEffect(() => {
    // Typed addresses all share the key "default", so the address is part of the entry.
    const entry = `${location.key} ${location.pathname}${location.search}`;
    const saved = positions.get(entry);
    const section = new URLSearchParams(location.search).get("section");
    const target = section ? document.getElementById(section) : null;

    if (navigationType === "POP" && saved !== undefined) {
      window.scrollTo(0, saved);
    } else if (target) {
      target.scrollIntoView();
      target.focus({ preventScroll: true });
    } else {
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
