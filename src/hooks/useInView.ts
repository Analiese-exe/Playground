import { useEffect, useState } from "react";

/** The id of the element crossing the middle of the screen, from a list in page order. */
export function useInView(ids: string[]) {
  const [current, setCurrent] = useState(ids[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((item) => item.isIntersecting);
        if (entry) {
          setCurrent(entry.target.id);
        }
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );

    for (const id of ids) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [ids]);

  return current;
}
