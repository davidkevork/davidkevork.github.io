import React from "react";
import { projects } from "../data/projects";
import { useReveal } from "../hooks/useReveal";

const Projects: React.FC = () => {
  const ref = useReveal<HTMLElement>();
  const project = projects[0];
  const { mock } = project;

  return (
    <section
      ref={ref}
      id="work"
      className="relative z-[1] mx-auto"
      style={{ maxWidth: 1140, padding: "90px 32px" }}
    >
      <div data-reveal className="dk-eyebrow mb-[14px]">
        03 — SELECTED WORK
      </div>
      <h2
        data-reveal
        className="font-display font-bold text-ink"
        style={{ fontSize: "clamp(30px,4vw,46px)", letterSpacing: "-.02em", marginBottom: 46 }}
      >
        Things I've built end-to-end
      </h2>

      <div
        data-reveal
        className="relative rounded-[24px] overflow-hidden"
        style={{
          border: "1px solid var(--line)",
          background:
            "linear-gradient(160deg,rgba(255,255,255,.04),rgba(255,255,255,.015))",
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(60% 80% at 88% 0%, rgb(var(--accent-rgb) / .10), transparent 60%)",
          }}
        />
        <div className="dk-two-col dk-project-col relative">
          {/* Copy */}
          <div style={{ padding: "clamp(28px,4vw,46px)" }}>
            <div className="flex items-center gap-3" style={{ marginBottom: 18 }}>
              <span
                className="grid place-items-center w-[44px] h-[44px] rounded-[12px] font-display font-bold text-[18px] text-ink"
                style={{
                  background: "rgb(var(--accent-rgb) / .16)",
                  border: "1px solid var(--line-strong)",
                }}
              >
                {project.glyph}
              </span>
              <div>
                <div className="font-display font-semibold text-[22px] text-ink">
                  {project.name}
                </div>
                <div className="font-mono text-[11.5px] text-muted">{project.meta}</div>
              </div>
            </div>

            {project.paragraphs.map((p, i) => (
              <p
                key={i}
                className="text-text-2"
                style={{
                  fontSize: 15.5,
                  lineHeight: 1.65,
                  marginBottom: i === project.paragraphs.length - 1 ? 24 : 14,
                }}
              >
                {p}
              </p>
            ))}

            <div className="flex flex-col gap-[11px]" style={{ marginBottom: 26 }}>
              {project.highlights.map((h) => (
                <div key={h} className="flex items-start gap-[10px]">
                  <span
                    className="flex-none rounded-[2px] bg-accent"
                    style={{ marginTop: 7, width: 6, height: 6 }}
                  />
                  <span className="text-[14px] text-text-2" style={{ lineHeight: 1.55 }}>
                    {h}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2" style={{ marginBottom: 28 }}>
              {project.stack.map((t) => (
                <span
                  key={t}
                  className="font-mono text-[11px] text-text-3"
                  style={{
                    padding: "5px 11px",
                    borderRadius: 7,
                    border: "1px solid var(--line)",
                    background: "var(--surface-raised)",
                  }}
                >
                  {t}
                </span>
              ))}
            </div>

            <a
              href={project.url}
              target="_blank"
              rel="noopener"
              className="dk-btn"
              style={{ fontSize: 14, padding: "12px 22px", borderRadius: 11 }}
            >
              {project.urlLabel}
              <span style={{ fontSize: 15 }}>↗</span>
            </a>
          </div>

          {/* Dashboard mock */}
          <div
            className="relative flex items-center"
            style={{
              padding:
                "clamp(24px,3vw,40px) clamp(24px,3vw,40px) clamp(24px,3vw,40px) 0",
            }}
          >
            <div
              className="w-full rounded-[16px] overflow-hidden"
              style={{
                border: "1px solid var(--line-strong)",
                background: "var(--color-surface-2)",
                boxShadow: "0 30px 70px -30px rgba(0,0,0,.9)",
              }}
            >
              <div
                className="flex items-center gap-[6px]"
                style={{
                  padding: "11px 14px",
                  borderBottom: "1px solid var(--line)",
                  background: "var(--surface-raised)",
                }}
              >
                {[0, 1, 2].map((i) => (
                  <span key={i} className="w-[9px] h-[9px] rounded-full" style={{ background: "#2a3550" }} />
                ))}
                <span className="font-mono text-[10px] text-muted" style={{ marginLeft: 10 }}>
                  trackmylang.com/dashboard
                </span>
              </div>
              <div style={{ padding: 18 }}>
                {/* Total hours + streak pill */}
                <div className="flex items-start justify-between gap-3" style={{ marginBottom: 16 }}>
                  <div>
                    <div className="font-mono text-[9px] tracking-[1px] text-muted">TOTAL HOURS</div>
                    <div
                      className="font-display text-ink"
                      style={{ fontWeight: 800, fontSize: 30, marginTop: 2, lineHeight: 1 }}
                    >
                      {mock.totalHours}
                      <span className="text-muted" style={{ fontSize: 15 }}>h</span>
                    </div>
                  </div>
                  <div
                    className="inline-flex items-center gap-[7px] rounded-full font-mono text-[11px]"
                    style={{ padding: "6px 12px", background: "rgba(249,115,22,.12)", color: "#f5c79b" }}
                  >
                    <span
                      className="w-[6px] h-[6px] rounded-full"
                      style={{ background: "#f97316", boxShadow: "0 0 8px #f97316" }}
                    />
                    {mock.streakLabel}
                  </div>
                </div>

                {/* Progress to goal */}
                <div style={{ marginBottom: 18 }}>
                  <div className="flex justify-between font-mono text-[10px] text-muted" style={{ marginBottom: 7 }}>
                    <span>Progress to {mock.goalHours}h</span>
                    <span className="text-accent" style={{ fontWeight: 600 }}>
                      {mock.progressPercent}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,.08)" }}>
                    <div
                      className="h-full rounded-full bg-accent"
                      style={{ width: `${mock.progressPercent}%` }}
                    />
                  </div>
                </div>

                {/* KPI stats */}
                <div className="flex gap-3" style={{ marginBottom: 14 }}>
                  {mock.kpis.map((k) => (
                    <div
                      key={k.label}
                      className="flex-1 rounded-[11px]"
                      style={{ border: "1px solid var(--line)", background: "var(--surface-raised)", padding: 12 }}
                    >
                      <div className="font-mono text-[9px] tracking-[1px] text-muted">{k.label}</div>
                      <div className="font-display font-bold text-ink" style={{ fontSize: 20, marginTop: 3 }}>
                        {k.value}
                      </div>
                      <div className="text-muted" style={{ fontSize: 10, marginTop: 2 }}>
                        {k.sub}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Category breakdown */}
                <div
                  className="rounded-[11px]"
                  style={{ border: "1px solid var(--line)", background: "var(--surface-raised)", padding: 13 }}
                >
                  <div className="font-mono text-[9px] tracking-[1px] text-muted" style={{ marginBottom: 11 }}>
                    HOURS BY ACTIVITY
                  </div>
                  <div className="flex flex-col gap-[9px]">
                    {mock.categories.map((c) => (
                      <div key={c.label} className="flex items-center gap-[9px] text-[12px]">
                        <span className="w-2 h-2 rounded-full flex-none" style={{ background: c.color }} />
                        <span className="text-text-2 flex-1">{c.label}</span>
                        <span
                          className="font-mono text-[11px] text-text-3"
                          style={{ fontVariantNumeric: "tabular-nums" }}
                        >
                          {c.hours}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
