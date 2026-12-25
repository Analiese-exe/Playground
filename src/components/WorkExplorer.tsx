import { useEffect, useRef, type CSSProperties, type MouseEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";

import { MorphLink } from "@/components/MorphLink";
import { Picture } from "@/components/Picture";
import { Pieces } from "@/components/Pieces";
import { withTransition } from "@/lib/transition";
import type { Role, WorkCategory } from "@/types/portfolio";

type Work = NonNullable<Role["work"]>;

/**
 * The work done in one role. Closed, it is a small stack of prints. Opened, the prints
 * become categories, and choosing one shows a short set of pieces below. The address
 * holds the state (`/?work=pineleap&type=motion`), so Back works and a view can be shared.
 */
export function WorkExplorer({ work, company }: { work: Work; company: string }) {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const rootRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  const isOpen = params.get("work") === work.id;
  const selected = isOpen ? work.categories.find((category) => category.id === params.get("type")) : undefined;

  const address = (type?: string) => `/?work=${work.id}${type ? `&type=${type}` : ""}`;

  const go = (to: string, options: { replace?: boolean; then?: () => void } = {}) =>
    withTransition("explorer", () => navigate(to, { replace: options.replace }), options.then);

  // A link to an open view should land on it.
  useEffect(() => {
    if (isOpen && window.scrollY === 0) {
      const target = selected ? rootRef.current : rootRef.current?.closest("li");
      target?.scrollIntoView();
    }
    // Only when the page first opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggle = () => {
    go(isOpen ? "/" : address());
  };

  const choose = (event: MouseEvent, category: WorkCategory) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    go(address(category.id), {
      replace: Boolean(selected),
      then: () => {
        titleRef.current?.focus({ preventScroll: true });
        rootRef.current?.scrollIntoView({ behavior: "instant" });
      }
    });
  };

  const onEscape = () => {
    if (selected) {
      go(address(), {
        then: () => rootRef.current?.querySelector<HTMLElement>(`[data-category="${selected.id}"]`)?.focus()
      });
    } else if (isOpen) {
      go("/", { then: () => toggleRef.current?.focus() });
    }
  };

  const state = selected ? "chosen" : isOpen ? "open" : "closed";

  return (
    <div
      ref={rootRef}
      className={`explorer explorer--${state}`}
      onKeyDown={(event) => {
        if (event.key === "Escape") onEscape();
      }}
    >
      <button
        ref={toggleRef}
        type="button"
        className="explorer__toggle"
        aria-expanded={isOpen}
        aria-controls={`${work.id}-work`}
        onClick={toggle}
      >
        <span className="link">{isOpen ? `Close ${work.product}` : `Look through my ${work.product} work`}</span>
      </button>

      <div id={`${work.id}-work`} role="group" aria-label={`${work.product} work at ${company}`}>
        {/* Closed, the stack is a picture of what is inside, and the button above opens it. */}
        <ul className="explorer__prints" onClick={isOpen ? undefined : toggle}>
          {work.categories.map((category, index) => (
            <li
              key={category.id}
              className="print"
              style={{ "--index": index } as CSSProperties}
            >
              <Link
                to={address(category.id)}
                data-category={category.id}
                aria-current={selected?.id === category.id ? "true" : undefined}
                tabIndex={isOpen ? undefined : -1}
                aria-hidden={isOpen ? undefined : true}
                onClick={(event) => {
                  if (isOpen) {
                    choose(event, category);
                  } else {
                    // Closed, any print opens the stack rather than jumping to one category.
                    event.preventDefault();
                  }
                }}
              >
                <span
                  className="print__image"
                  style={{ viewTransitionName: `print-${work.id}-${category.id}` } as CSSProperties}
                >
                  <Picture
                    src={category.thumbnail.src}
                    alt=""
                    style={{ objectPosition: category.thumbnail.position }}
                    sizes="(min-width: 760px) 24vw, 46vw"
                  />
                </span>
                <span className="print__name">{category.name}</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="explorer__pieces" hidden={!selected}>
          <h4 ref={titleRef} tabIndex={-1}>
            {selected?.name}
          </h4>
          {selected ? (
            <>
              <p className="explorer__intro">{selected.intro}</p>
              <Pieces key={selected.id} pieces={selected.pieces} />
              {work.project ? (
                <p className="explorer__more">
                  <MorphLink className="link" to={`/projects/${work.project}`}>
                    See the {work.product} project
                  </MorphLink>
                </p>
              ) : null}
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
