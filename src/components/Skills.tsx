import type { FC } from "react";
import { CERTIFICATIONS, EDUCATION, SKILL_ROWS } from "../data/skills";

const Skills: FC = () => (
  <section id="skills">
    <div className="inner">
      <h2>Skills and credentials</h2>
      <div className="grid">
        <article className="tile slab s6 start">
          <h3>Skills</h3>
          <dl className="skills">
            {SKILL_ROWS.map((row) => (
              <div key={row.label}>
                <dt>{row.label}</dt>
                <dd>{row.items}</dd>
              </div>
            ))}
          </dl>
        </article>
        <article className="tile slab s3 start">
          <h3>AWS certifications</h3>
          <ul className="list">
            {CERTIFICATIONS.map((cert) => (
              <li key={cert.title}>
                {cert.title} <span>{cert.note}</span>
              </li>
            ))}
          </ul>
        </article>
        <article className="tile slab s3 start">
          <h3>Education</h3>
          <ul className="list">
            {EDUCATION.map((item) => (
              <li key={item.title}>
                {item.title} <span>{item.note}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </div>
  </section>
);

export default Skills;
