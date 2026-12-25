import { flushSync } from "react-dom";

type Kind = "page" | "explorer";

/**
 * Runs a change inside a view transition, so elements that share a
 * `view-transition-name` before and after glide between the two places. Browsers
 * without view transitions, and people who ask for less motion, get the change at once.
 * The change runs a moment later, so anything that needs the new page, like moving
 * focus, belongs in `afterChange`.
 */
export function withTransition(kind: Kind, change: () => void, afterChange?: () => void) {
  const update = () => {
    flushSync(change);
    afterChange?.();
  };
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (still || !document.startViewTransition) {
    update();
    return;
  }

  const root = document.documentElement;
  root.dataset.transition = kind;
  const transition = document.startViewTransition(update);
  transition.finished.finally(() => {
    if (root.dataset.transition === kind) {
      delete root.dataset.transition;
    }
  });
}
