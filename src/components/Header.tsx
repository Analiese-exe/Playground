import { Link } from "react-router-dom";

import { MoonIcon, SunIcon } from "@/components/icons";
import { profile } from "@/data/portfolio";
import type { ThemeMode } from "@/types/portfolio";

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Header({ theme, onToggleTheme }: HeaderProps) {
  const nextTheme = theme === "light" ? "dark" : "light";

  return (
    <header className="header wrap">
      <Link className="header__name" to="/">
        {profile.name}
      </Link>
      <nav className="header__nav" aria-label="Main">
        <Link to="/?section=work">Work</Link>
        <Link to="/?section=about">About</Link>
        <Link to="/?section=contact">Contact</Link>
      </nav>
      <button
        className="icon-button"
        type="button"
        onClick={onToggleTheme}
        aria-label={`Switch to ${nextTheme} mode`}
        title={`Switch to ${nextTheme} mode`}
      >
        {theme === "light" ? <MoonIcon /> : <SunIcon />}
      </button>
    </header>
  );
}
