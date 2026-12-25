import { useEffect, useState } from "react";

/** The id of the last section whose heading has passed the top third of the screen. */
export function useCurrentSection(sections: { id: string }[]) {
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    const update = () => {
      const line = window.innerHeight / 3;
      const passed = sections.filter(({ id }) => {
        const heading = document.getElementById(id);
        return heading !== null && heading.getBoundingClientRect().top <= line;
      });
      setCurrent(passed.length > 0 ? passed[passed.length - 1].id : null);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [sections]);

  return current;
}
