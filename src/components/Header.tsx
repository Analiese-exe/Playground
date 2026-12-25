import { Link, NavLink } from "react-router-dom";

import { profile } from "@/data/profile";

export function Header() {
  return (
    <header className="header">
      <div className="wrap header__row">
        <Link className="header__name" to="/">
          {profile.name}
        </Link>
        <nav className="header__nav" aria-label="Main">
          <Link to="/#work">Work</Link>
          <Link to="/#experience">Experience</Link>
          <Link to="/#about">About</Link>
          <NavLink to="/resume">Resume</NavLink>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}
