import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";

import { CaseBlocks } from "@/components/CaseBlocks";
import { Facts } from "@/components/Facts";
import { ArrowIcon } from "@/components/icons";
import { Lightbox } from "@/components/Lightbox";
import { ProjectCover } from "@/components/ProjectCover";
import { Quote } from "@/components/Quote";
import { profile, projects } from "@/data/portfolio";
import { useCurrentSection } from "@/hooks/useCurrentSection";
import type { CaseStudy, FigureItem } from "@/types/portfolio";

function CaseStudyPage({ project, next }: { project: CaseStudy; next: CaseStudy }) {
  const [enlarged, setEnlarged] = useState<FigureItem | null>(null);
  const currentSection = useCurrentSection(project.sections);

  useEffect(() => {
    document.title = `${project.name}, ${profile.name}`;
  }, [project]);

  return (
    <main>
      <article>
        <header className="case-head wrap">
          <p className="case-head__name">{project.name}</p>
          <h1 tabIndex={-1}>{project.headline}</h1>
          <p className="case-head__intro">{project.intro}</p>
        </header>

        <div className="wrap">
          <ProjectCover project={project} wide priority />
        </div>

        <div className="wrap">
          <h2 className="visually-hidden">In short</h2>
          <Facts className="brief" facts={project.brief} />
          <Facts className="facts" facts={project.facts} />
        </div>

        <div className="case-body wrap">
          <nav className="contents" aria-labelledby="contents-title">
            <h2 id="contents-title">On this page</h2>
            <ol>
              {project.sections.map((section) => (
                <li key={section.id}>
                  <Link
                    to={`/projects/${project.slug}?section=${section.id}`}
                    aria-current={currentSection === section.id ? "true" : undefined}
                  >
                    {section.nav}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>

          <div className="case-sections">
            {project.sections.map((section) => (
              <section key={section.id} aria-labelledby={section.id}>
                <h2 id={section.id} tabIndex={-1}>
                  {section.title}
                </h2>
                <CaseBlocks blocks={section.blocks} onEnlarge={setEnlarged} />
              </section>
            ))}

            {project.testimonial ? (
              <Quote testimonial={project.testimonial} context={`Client on ${project.name}`} />
            ) : null}

            {project.external ? (
              <p className="case-external">
                <a href={project.external.href} target="_blank" rel="noreferrer">
                  {project.external.label}
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </p>
            ) : null}
          </div>
        </div>
      </article>

      <nav className="next wrap" aria-label="Next project">
        <Link to={`/projects/${next.slug}`}>
          <span className="next__label">Next project</span>
          <span className="next__title">
            {next.name}: {next.headline.charAt(0).toLowerCase() + next.headline.slice(1)}
          </span>
          <ArrowIcon />
        </Link>
      </nav>

      <Lightbox figure={enlarged} onClose={() => setEnlarged(null)} />
    </main>
  );
}

export function ProjectPage() {
  const { projectSlug } = useParams();
  const index = projects.findIndex((project) => project.slug === projectSlug);

  if (index === -1) {
    return <Navigate to="/?section=work" replace />;
  }

  return (
    <CaseStudyPage key={projectSlug} project={projects[index]} next={projects[(index + 1) % projects.length]} />
  );
}
