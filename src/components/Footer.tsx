import { Link } from "react-router-dom";

import { CopyEmailButton } from "@/components/CopyEmailButton";
import { profile, socialLinks } from "@/data/profile";

export function Footer() {
  return (
    <footer className="footer" id="contact" tabIndex={-1} aria-labelledby="contact-title">
      <div className="wrap">
        <h2 id="contact-title" className="footer__title">
          Hiring? I’d like to hear about the role.
        </h2>
        <div className="footer__email">
          <a className="footer__address" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <CopyEmailButton email={profile.email} />
        </div>
        <ul className="footer__links">
          {socialLinks.map((link) => (
            <li key={link.text}>
              <a href={link.href} target="_blank" rel="noreferrer">
                {link.text}
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
          <li>
            <Link to="/resume">Resume</Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
