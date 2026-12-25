import { useCallback, useEffect, useState } from "react";

import type { ThemeMode } from "@/types/portfolio";

// The previous site saved "dark" for every visitor under "portfolio-theme",
// so that value can't be trusted as a choice. Keep in step with index.html.
const STORAGE_KEY = "portfolio-theme-choice";

export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>(() =>
    document.documentElement.dataset.theme === "dark" ? "dark" : "light"
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      const next = current === "light" ? "dark" : "light";
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Storage can be blocked. The choice still holds for this visit.
      }
      return next;
    });
  }, []);

  return { theme, toggleTheme };
}
