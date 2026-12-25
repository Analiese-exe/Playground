import { WorkExplorer } from "@/components/WorkExplorer";
import { education, experience } from "@/data/experience";

export function Experience() {
  return (
    <section id="experience" className="experience wrap" tabIndex={-1} aria-labelledby="experience-title">
      <h2 id="experience-title" className="section-title">
        Experience
      </h2>

      <ol className="roles">
        {experience.map((role) => (
          <li key={role.company} className={role.work ? "role role--work" : "role"}>
            <div className="role__head">
              <h3>{role.company}</h3>
              <p>{role.title}</p>
              <p className="muted">{role.dates}</p>
            </div>
            <p className="role__text">{role.description}</p>
            {role.work ? <WorkExplorer work={role.work} company={role.company} /> : null}
          </li>
        ))}
      </ol>

      <h3 className="visually-hidden">Education and awards</h3>
      <ul className="roles roles--small">
        {education.map((item) => (
          <li key={item.title} className="role">
            <div className="role__head">
              <h4>{item.title}</h4>
              <p>{item.place}</p>
              <p className="muted">{item.dates}</p>
            </div>
            <p className="role__text">{item.detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
