import { Link } from "react-router-dom";

import { Experience } from "@/components/Experience";
import { Picture } from "@/components/Picture";
import { SelectedWork } from "@/components/SelectedWork";
import { about, introduction, profile } from "@/data/profile";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export function HomePage() {
  useDocumentTitle();
  const [opening, emphasis, ending] = introduction.statement;

  return (
    <main id="main" tabIndex={-1}>
      <section className="intro wrap">
        <h1 tabIndex={-1}>
          {opening}
          <em>{emphasis}</em>
          {ending}
        </h1>
        <p>{introduction.detail}</p>
      </section>

      <SelectedWork />
      <Experience />

      <section id="about" className="about wrap" tabIndex={-1} aria-labelledby="about-title">
        <h2 id="about-title" className="section-title">
          About
        </h2>
        <Picture className="about__portrait" src={profile.portrait} alt="Analiese, against an orange wall" sizes="(min-width: 760px) 340px, 60vw" />
        <div className="about__text">
          {about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p>
            <Link className="link" to="/resume">
              Read my resume
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
