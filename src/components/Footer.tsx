import { CopyEmailButton } from "@/components/CopyEmailButton";
import { profile, socialLinks } from "@/data/portfolio";
import { useAmbientSound } from "@/hooks/useAmbientSound";

export function Footer() {
  const { isPlaying, toggle } = useAmbientSound();

  return (
    <footer className="footer">
      <div className="wrap">
        <h2 id="contact" tabIndex={-1} className="footer__title">
          Hiring a product designer? Email me.
        </h2>
        <div className="footer__email">
          <a className="footer__address" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <CopyEmailButton email={profile.email} />
        </div>
        <div className="footer__end">
          <ul className="footer__links">
            {socialLinks.map((link) => (
              <li key={link.text}>
                <a href={link.href} target="_blank" rel="noreferrer">
                  {link.text}
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
          <button className="text-button" type="button" onClick={toggle} aria-pressed={isPlaying}>
            {isPlaying ? "Stop the music" : "Play some music"}
          </button>
        </div>
      </div>
    </footer>
  );
}
