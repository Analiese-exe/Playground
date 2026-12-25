import type { CSSProperties } from "react";
import { Navigate, useParams } from "react-router-dom";

import { CoverArt } from "@/components/CoverArt";
import { MorphLink } from "@/components/MorphLink";
import { Pieces } from "@/components/Pieces";
import { projects } from "@/data/projects";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export function ProjectPage() {
  const { projectSlug } = useParams();
  const slug = projectSlug?.replace(/\.html$/, "");
  const index = projects.findIndex((item) => item.slug === slug);
  const project = projects[index];
  useDocumentTitle(project?.name);

  if (!project) {
    return <Navigate to="/" replace />;
  }

  const next = projects[(index + 1) % projects.length];

  return (
    <main id="main" tabIndex={-1} key={project.slug}>
      <header className="project-head wrap">
        <h1 tabIndex={-1}>{project.name}</h1>
        <p className="project-head__summary">{project.summary}</p>
        <dl className="facts">
          {project.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div className="wrap">
        <div className="cover cover--hero" style={{ viewTransitionName: `cover-${project.slug}` } as CSSProperties}>
          <CoverArt cover={project.cover} priority dragAnywhere />
        </div>
      </div>

      {project.story?.map((section) => (
        <section key={section.title} className="story wrap">
          <h2>{section.title}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {section.pieces ? <Pieces pieces={section.pieces} /> : null}
        </section>
      ))}

      <section className="wrap project-pieces" aria-labelledby="screens-title">
        <h2 id="screens-title" className="visually-hidden">
          The design
        </h2>
        <Pieces pieces={project.pieces} />
      </section>

      {project.testimonial ? (
        <figure className="testimonial wrap">
          <blockquote>“{project.testimonial.quote}”</blockquote>
          <figcaption>
            {project.testimonial.author}
            <span className="muted">{project.testimonial.role}</span>
          </figcaption>
        </figure>
      ) : null}

      {project.external ? (
        <p className="wrap project-external">
          <a className="link" href={project.external.href} target="_blank" rel="noreferrer">
            {project.external.label}
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </p>
      ) : null}

      <nav className="next wrap" aria-label="Next project">
        <div className="next__text">
          <p className="muted">Next project</p>
          <p className="next__name">
            <MorphLink to={`/projects/${next.slug}`}>{next.name}</MorphLink>
          </p>
          <p>{next.summary}</p>
        </div>
        <div className="cover" style={{ viewTransitionName: `cover-${next.slug}` } as CSSProperties}>
          <CoverArt cover={next.cover} />
          <MorphLink className="cover__link" draggable={false} to={`/projects/${next.slug}`} tabIndex={-1} aria-hidden="true" />
        </div>
      </nav>
    </main>
  );
}
