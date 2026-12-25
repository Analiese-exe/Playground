import type { CSSProperties } from "react";

import { CoverArt } from "@/components/CoverArt";
import { MorphLink } from "@/components/MorphLink";
import { projects } from "@/data/projects";
import { useInView } from "@/hooks/useInView";
import type { Project } from "@/types/portfolio";

const coverId = (slug: string) => `cover-${slug}`;
const coverIds = projects.map((project) => coverId(project.slug));

const context = (project: Project) => [project.company, project.year].filter(Boolean).join(", ");

function ProjectDetails({ project }: { project: Project }) {
  return (
    <>
      <p>{project.summary}</p>
      <p className="muted">
        {context(project) ? (
          <>
            {context(project)}
            <br />
          </>
        ) : null}
        {project.kind}
        <br />
        {project.role}
      </p>
    </>
  );
}

/**
 * On wide screens a list of names stays put while the covers scroll past, and the
 * project in view opens up in the list. On narrow screens each cover carries its own text.
 */
export function SelectedWork() {
  const current = useInView(coverIds);

  return (
    <section id="work" className="work wrap" tabIndex={-1} aria-labelledby="work-title">
      <h2 id="work-title" className="visually-hidden">
        Selected work
      </h2>

      <ol className="work__index">
        {projects.map((project) => {
          const isCurrent = current === coverId(project.slug);
          return (
            <li
              key={project.slug}
              className={isCurrent ? "work__entry work__entry--current" : "work__entry"}
              style={{ "--tint": project.tint } as CSSProperties}
            >
              <button
                type="button"
                className="work__name"
                aria-current={isCurrent ? "true" : undefined}
                onClick={() => document.getElementById(coverId(project.slug))?.scrollIntoView({ block: "center" })}
              >
                <span>{project.name}</span>
              </button>
              <div className="work__fold">
                <div>
                  <ProjectDetails project={project} />
                  <MorphLink className="link" to={`/projects/${project.slug}`}>
                    See {project.name}
                  </MorphLink>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="work__covers">
        {projects.map((project, index) => (
          <article key={project.slug} id={coverId(project.slug)} className="cover-card">
            <div className="cover" style={{ viewTransitionName: `cover-${project.slug}` } as CSSProperties}>
              <CoverArt cover={project.cover} priority={index === 0} />
              <MorphLink className="cover__link" draggable={false} to={`/projects/${project.slug}`} aria-label={`See ${project.name}`} />
            </div>
            <div className="cover-card__text">
              <h3>
                <MorphLink to={`/projects/${project.slug}`}>{project.name}</MorphLink>
              </h3>
              <ProjectDetails project={project} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
