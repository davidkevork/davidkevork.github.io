import type { FC } from "react";
import { SCENE_SVG } from "../lib/scenes";
import { EXTERNAL_LINK_PROPS } from "../lib/linkify";

/* Hoisted per scene so the dangerouslySetInnerHTML props are stable —
   React 19 resets innerHTML whenever this prop object changes identity. */
const SCENE_MARKUP: Record<string, { __html: string }> = Object.fromEntries(
  Object.entries(SCENE_SVG).map(([name, svg]) => [name, { __html: svg }]),
);

/* Seven tiles mirroring the source grid; every figure is resume-sourced
   (3,000,000 / 60+ / 100+ / <72 hours) plus TrackMyLang's own numbers. */
const Work: FC = () => (
  <section id="work">
    <div className="inner">
      <h2>Shipped at InDebted</h2>
      <div className="grid">
        <article className="tile slab s4 row">
          <div>
            <h3>Promise to Pay, led end to end</h3>
            <p>
              Customers who can't pay today pick a date and are charged automatically. David led
              the feature from idea to launch.
            </p>
          </div>
          <div
            className="scene"
            aria-hidden="true"
            dangerouslySetInnerHTML={SCENE_MARKUP.calendar}
          />
        </article>

        <article className="tile slab">
          <div
            className="scene"
            aria-hidden="true"
            dangerouslySetInnerHTML={SCENE_MARKUP.cost}
          />
          <div>
            <h3>Filter-based targeting and dynamic eligibility rules</h3>
            <p>
              He built filter-based campaign targeting and led the delivery of dynamic eligibility
              rules. Each is used by 100+ campaigns.
            </p>
          </div>
        </article>

        <article className="tile slab">
          <div
            className="scene"
            aria-hidden="true"
            dangerouslySetInnerHTML={SCENE_MARKUP.batches}
          />
          <div>
            <h3>3 million settlement offers, batched automatically</h3>
            <p>Automated batch processing means settlement offers flow out without manual steps.</p>
          </div>
        </article>

        <article className="tile slab s4 row">
          <div>
            <h3>60+ payment plan scenarios, tested as one flow</h3>
            <p>
              Local tests chain the Lambdas together using the events each step generates, not
              mocks. They catch breaks that isolated unit tests miss.
            </p>
          </div>
          <div
            className="scene"
            aria-hidden="true"
            dangerouslySetInnerHTML={SCENE_MARKUP.flow}
          />
        </article>

        <article className="tile slab s3">
          <div
            className="scene"
            aria-hidden="true"
            dangerouslySetInnerHTML={SCENE_MARKUP.agents}
          />
          <div>
            <h3>Claude Code agents working in parallel</h3>
            <p>
              David handles architecture, task breakdown, sequencing and review. AI also runs
              end-to-end tests and daily payment health checks.
            </p>
          </div>
        </article>

        <article className="tile slab s3">
          <dl className="markets">
            <div>
              <dt>France</dt>
              <dd>SEPA Direct Debit, EU data lake, compliant notices and two-way RCS messaging</dd>
            </div>
            <div>
              <dt>UAE</dt>
              <dd>Localisation and compliance for the first Middle East rollout</dd>
            </div>
            <div>
              <dt>United States</dt>
              <dd>Clients moved over from a legacy collections platform</dd>
            </div>
          </dl>
          <div>
            <h3>New markets on one platform</h3>
            <p>Each country brings its own payment methods, rules and messages.</p>
          </div>
        </article>

        <article className="tile slab s6 row project">
          <div>
            <h2>TrackMyLang</h2>
            <p>
              David's own product: a free tracker for people learning a language. It adds up
              immersion, Anki and study hours, with 40,000+ videos in 35+ languages. No account
              needed.
            </p>
            <a className="button" href="https://trackmylang.com/" {...EXTERNAL_LINK_PROPS}>
              Open TrackMyLang
            </a>
          </div>
          <div
            className="scene"
            aria-hidden="true"
            dangerouslySetInnerHTML={SCENE_MARKUP.blocks}
          />
        </article>
      </div>
    </div>
  </section>
);

export default Work;
