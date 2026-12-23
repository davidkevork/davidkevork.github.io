import { useMemo, useState } from "react";
import type { FC } from "react";
import { ACCOUNTS } from "../data/statement";
import { linkify } from "../lib/linkify";

const Statement: FC = () => {
  const [filter, setFilter] = useState("All");
  const period = useMemo(
    () =>
      "Sep 2017 to " +
      new Intl.DateTimeFormat("en-AU", { month: "short", year: "numeric" }).format(new Date()),
    [],
  );

  return (
    <section id="statement">
      <div className="inner">
        <div className="intro">
          <h1>Statement of work</h1>
          <p>David's work since 2017, itemised. Open a line to see what he did.</p>
        </div>
        <div className="sheet slab">
          <dl className="holder">
            <div>
              <dt>Account holder</dt>
              <dd>David Kevork</dd>
            </div>
            <div>
              <dt>Current role</dt>
              <dd>Software Engineer, InDebted</dd>
            </div>
            <div>
              <dt>Based in</dt>
              <dd>Melbourne, Australia</dd>
            </div>
            <div>
              <dt>Statement period</dt>
              <dd>{period}</dd>
            </div>
          </dl>
          <div className="filters" role="group" aria-label="Filter by employer">
            {["All", ...ACCOUNTS.map((account) => account.name)].map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={filter === name || undefined}
                onClick={() => setFilter(name)}
              >
                {name}
              </button>
            ))}
          </div>
          <div>
            {ACCOUNTS.map((account) => (
              <div
                key={account.name}
                className="account"
                hidden={filter !== "All" && account.name !== filter}
              >
                <div className="account-head">
                  <div>
                    <h2>{account.name}</h2>
                    <p>{account.about}</p>
                  </div>
                  <p>{account.period}</p>
                </div>
                {account.entries.map((entry) => (
                  <details
                    key={entry.description}
                    className="entry"
                    open={entry.description === "Promise to Pay"}
                  >
                    <summary>
                      <span>{entry.description}</span>
                      <span className="kind">{entry.kind}</span>
                      <span className={/\d/.test(entry.result) ? "result number" : "result"}>
                        {entry.result}
                      </span>
                    </summary>
                    <p>{linkify(entry.details)}</p>
                  </details>
                ))}
              </div>
            ))}
          </div>
          <div className="sheet-foot">
            <p>Questions about this statement?</p>
            <a className="button" href="#contact">
              Contact David
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Statement;
