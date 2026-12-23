import { useState } from "react";
import type { FC } from "react";
import { JOBS } from "../data/jobs";
import Timeline from "./Timeline";

/* Single-open accordion: controlled `open` keeps bars and details in
   sync — opening one job closes the others, exactly like the source. */
const Experience: FC = () => {
  const [openJob, setOpenJob] = useState<string | null>(JOBS[0]?.name ?? null);

  return (
    <section id="experience">
      <div className="inner">
        <h2>Experience</h2>
        <div className="career">
          <Timeline openJob={openJob} onOpen={setOpenJob} />
          <div className="jobs slab">
            {JOBS.map((job) => (
              <details
                key={job.name}
                className="job"
                open={openJob === job.name}
                onToggle={(event) => {
                  if (event.currentTarget.open) setOpenJob(job.name);
                  else if (openJob === job.name) setOpenJob(null);
                }}
              >
                <summary>
                  <i style={{ background: `var(--m-${job.color})` }} />
                  <div>
                    <h3>{job.name}</h3>
                    <p>
                      {job.role}, {job.period}
                    </p>
                  </div>
                </summary>
                <div className="detail">
                  <p>{job.blurb}</p>
                  <ul>
                    {job.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                  <p className="tools">{job.tools}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
