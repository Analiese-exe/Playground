import { profile, socialLinks } from "@/data/profile";
import { resume } from "@/data/resume";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export function ResumePage() {
  useDocumentTitle("Resume");
  const linkedIn = socialLinks[0];

  return (
    <main id="main" tabIndex={-1} className="resume wrap">
      <header className="resume__head">
        <h1 tabIndex={-1}>{profile.name}</h1>
        <p>{resume.title}</p>
        <p className="muted">
          {resume.location}
          <br />
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <br />
          <a href={linkedIn.href}>{linkedIn.href.replace("https://www.", "")}</a>
          <span className="resume__print-only">
            <br />
            analiesedesigns.vercel.app
          </span>
        </p>
        <a className="button resume__download" href={profile.cv} download>
          Download PDF
        </a>
      </header>

      <div className="resume__body">
        <p className="resume__summary">{resume.summary}</p>

        <section>
          <h2>Experience</h2>
          {resume.roles.map((role) => (
            <article key={role.title}>
              <h3>{role.title}</h3>
              <p className="muted">
                {role.company}, {role.dates}
              </p>
              <p>{role.note}</p>
              <ul>
                {role.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section>
          <h2>Projects</h2>
          {resume.projects.map((project) => (
            <article key={project.title}>
              <h3>{project.title}</h3>
              <ul>
                {project.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section>
          <h2>Skills</h2>
          <dl>
            {resume.skills.map((skill) => (
              <div key={skill.label}>
                <dt>{skill.label}</dt>
                <dd>{skill.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <h2>Education and certificates</h2>
          <ul>
            {resume.education.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
