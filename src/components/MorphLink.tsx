import type { MouseEvent, ReactNode } from "react";
import { Link, useNavigate, type LinkProps } from "react-router-dom";

import { withTransition } from "@/lib/transition";

/** A link whose cover grows into the next page. Modified clicks keep their usual meaning. */
export function MorphLink({ children, onClick, to, ...rest }: LinkProps & { children?: ReactNode }) {
  const navigate = useNavigate();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    withTransition("page", () => navigate(to));
  };

  return (
    <Link to={to} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}
