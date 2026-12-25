import { useEffect, useRef, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";

import { DragIcon } from "@/components/icons";

const INTRO_START = 88;
const INTRO_MS = 1300;

interface CompareProps {
  before: ReactNode;
  after: ReactNode;
  labels: [string, string];
  /** What the two sides show. Announced with the slider. */
  name: string;
  /** Where the divider comes to rest, as a percentage from the left. */
  rest?: number;
  /** Lets the whole surface be dragged. Leave off when the surface is also a link. */
  dragAnywhere?: boolean;
}

/** Two layers with the same geometry and a divider that wipes between them. */
export function Compare({ before, after, labels, name, rest = 34, dragAnywhere = false }: CompareProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);
  const position = useRef(rest);
  const wasTouched = useRef(false);

  // The divider moves many times a second, so it is written to the page directly.
  const moveTo = (value: number) => {
    const next = Math.min(100, Math.max(0, value));
    position.current = next;
    rootRef.current?.style.setProperty("--at", `${next}%`);
    handleRef.current?.setAttribute("aria-valuenow", String(Math.round(next)));
    handleRef.current?.setAttribute("aria-valuetext", `${Math.round(next)}% ${labels[0]}, ${Math.round(100 - next)}% ${labels[1]}`);
  };

  // The first time it is seen, the divider slides into place to show that it moves.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          return;
        }
        observer.disconnect();
        const start = performance.now();
        const step = (now: number) => {
          if (wasTouched.current) {
            return;
          }
          const progress = Math.min(1, Math.max(0, now - start) / INTRO_MS);
          const eased = 1 - Math.pow(1 - progress, 4);
          moveTo(INTRO_START + (rest - INTRO_START) * eased);
          if (progress < 1) {
            frame = requestAnimationFrame(step);
          }
        };
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.4 }
    );
    observer.observe(root);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const follow = (event: PointerEvent) => {
    const box = rootRef.current?.getBoundingClientRect();
    if (box) {
      moveTo(((event.clientX - box.left) / box.width) * 100);
    }
  };

  const drag = {
    onPointerDown: (event: PointerEvent<HTMLDivElement>) => {
      if (event.button !== 0) {
        return;
      }
      wasTouched.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      if (dragAnywhere) {
        follow(event);
      }
    },
    onPointerMove: (event: PointerEvent<HTMLDivElement>) => {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        follow(event);
      }
    }
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const stops: Record<string, number> = {
      ArrowLeft: position.current - 5,
      ArrowDown: position.current - 5,
      ArrowRight: position.current + 5,
      ArrowUp: position.current + 5,
      Home: 0,
      End: 100
    };
    if (event.key in stops) {
      event.preventDefault();
      wasTouched.current = true;
      moveTo(stops[event.key]);
    }
  };

  return (
    <div
      ref={rootRef}
      className={dragAnywhere ? "compare compare--drag" : "compare"}
      style={{ "--at": `${rest}%` } as CSSProperties}
      {...(dragAnywhere ? drag : {})}
    >
      <div className="compare__layer compare__layer--before">
        {before}
      </div>
      <div className="compare__layer compare__layer--after">
        {after}
      </div>
      <div
        ref={handleRef}
        className="compare__handle"
        role="slider"
        tabIndex={0}
        aria-label={`Compare ${labels[0].toLowerCase()} and ${labels[1].toLowerCase()}. ${name}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={rest}
        aria-valuetext={`${rest}% ${labels[0]}, ${100 - rest}% ${labels[1]}`}
        onKeyDown={onKeyDown}
        {...(dragAnywhere ? {} : drag)}
      >
        <span className="compare__grip">
          <DragIcon />
        </span>
        <span className="compare__label compare__label--before" aria-hidden="true">
          {labels[0]}
        </span>
        <span className="compare__label compare__label--after" aria-hidden="true">
          {labels[1]}
        </span>
      </div>
    </div>
  );
}
