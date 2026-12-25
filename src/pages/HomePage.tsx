import { useEffect } from "react";
import { Link } from "react-router-dom";

import { Facts } from "@/components/Facts";
import { Picture } from "@/components/Picture";
import { ProjectCover } from "@/components/ProjectCover";
import { Quote } from "@/components/Quote";
import { about, award, education, experiences, profile, projects, tools } from "@/data/portfolio";

/** The first two projects get a full-width cover. */
const WIDE_COUNT = 2;

export function HomePage() {
  useEffect(() => {
    document.title = `${profile.name}, ${profile.role}`;
  }, []);

  const recommended = projects.find((project) => project.testimonial);

  return (
    <main>
      <section className="hero wrap">
        <h1 tabIndex={-1}>
          I’m {profile.firstName}. I design products that help people{" "}
          {projects.map((project, index) => (
            <span key={project.slug}>
              <Link className={`hero__link hero__link--${project.slug}`} to={`/projects/${project.slug}`}>
                {project.helps}
              </Link>
              {index < projects.length - 2 ? ", " : index === projects.length - 2 ? " and " : "."}
            </span>
          ))}
        </h1>
        <p>
          Product designer. Currently {experiences[0].title} at {experiences[0].company}, previously {experiences[1].title} at{" "}
          {experiences[1].company}.
        </p>
      </section>

      <section className="work wrap" aria-labelledby="work">
        <h2 id="work" tabIndex={-1} className="visually-hidden">
          Work
        </h2>
        {projects.map((project, index) => {
          const wide = index < WIDE_COUNT;
          return (
            <article key={project.slug} className={wide ? "project project--wide" : "project"}>
              <ProjectCover project={project} wide={wide} priority={index === 0} />
              <div className="project__text">
                <div>
                  <h3>
                    <Link to={`/projects/${project.slug}`}>{project.name}</Link>
                  </h3>
                  <p>{project.headline}</p>
                </div>
                <Facts className="project__facts" facts={project.card} />
              </div>
            </article>
          );
        })}
      </section>

      {recommended?.testimonial ? (
        <section className="wrap" aria-label="Recommendation">
          <Quote testimonial={recommended.testimonial} context={`Client on ${recommended.name}`} />
        </section>
      ) : null}

      <section className="about wrap" aria-labelledby="about">
        <Picture className="about__photo" src={profile.avatarSrc} alt={`Portrait of ${profile.name}`} sizes="(min-width: 760px) 360px, 60vw" />
        <div className="about__text">
          <h2 id="about" tabIndex={-1}>
            About me
          </h2>
          {about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <dl className="history">
            <div>
              <dt>Experience</dt>
              {experiences.map((item) => (
                <dd key={item.company}>
                  <strong>
                    {item.title}, {item.company}
                  </strong>
                  <span>{item.date}</span>
                </dd>
              ))}
            </div>
            <div>
              <dt>Education</dt>
              <dd>
                <strong>
                  {education.degree}, {education.school}
                </strong>
                <span>{education.date}</span>
              </dd>
            </div>
            <div>
              <dt>Award</dt>
              <dd>
                <strong>{award.title}</strong>
                <span>{award.date}</span>
              </dd>
            </div>
            <div>
              <dt>Tools</dt>
              <dd>{tools.join(", ")}</dd>
            </div>
          </dl>
        </div>
      </section>
    </main>
  );
}
