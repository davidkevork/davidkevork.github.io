import React, { useState } from "react";
import { experiences } from "../data/experience";
import { useReveal } from "../hooks/useReveal";

const Experience: React.FC = () => {
  const ref = useReveal<HTMLElement>();
  const [open, setOpen] = useState(0);

  return (
    <section
      ref={ref}
      id="experience"
      className="relative z-[1] mx-auto"
      style={{ maxWidth: 1040, padding: "90px 32px" }}
    >
      <div data-reveal className="dk-eyebrow mb-[14px]">
        02 — EXPERIENCE
      </div>
      <h2
        data-reveal
        className="font-display font-bold text-ink"
        style={{ fontSize: "clamp(30px,4vw,46px)", letterSpacing: "-.02em", marginBottom: 14 }}
      >
        Where I've made an impact
      </h2>
      <p data-reveal className="font-mono text-[14px] text-muted" style={{ marginBottom: 46 }}>
        Tap a role to expand the details.
      </p>

      <div className="relative">
        <div
          className="absolute"
          style={{
            left: 7,
            top: 6,
            bottom: 6,
            width: 2,
            background:
              "linear-gradient(180deg,var(--color-accent),transparent)",
            opacity: 0.4,
          }}
        />
        <div className="flex flex-col gap-[18px]">
          {experiences.map((role, i) => {
            const isOpen = open === i;
            const panelId = `exp-panel-${i}`;
            const toggle = () => setOpen(isOpen ? -1 : i);
            return (
              <div key={role.company} data-reveal className="relative" style={{ paddingLeft: 42 }}>
                <span
                  className="absolute rounded-full"
                  style={{
                    left: 0,
                    top: 24,
                    width: 16,
                    height: 16,
                    background: "#0b0907",
                    border: "2px solid var(--color-accent)",
                    boxShadow: "0 0 0 4px #0b0907, 0 0 14px var(--accent-glow)",
                  }}
                />
                <div className="dk-card overflow-hidden">
                  <div
                    role="button"
                    tabIndex={0}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={toggle}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        toggle();
                      }
                    }}
                    className="cursor-pointer flex items-start justify-between gap-5"
                    style={{ padding: "24px 26px" }}
                  >
                    <div>
                      <div className="flex items-center gap-[10px] flex-wrap">
                        <h3 className="font-display font-semibold text-[20px] text-ink">
                          {role.role}
                        </h3>
                        <span className="text-[14px] text-accent">@ {role.company}</span>
                      </div>
                      <div className="font-mono text-[12px] text-muted tracking-[.3px]" style={{ marginTop: 7 }}>
                        {role.duration}
                      </div>
                      <p className="text-[14.5px] text-text-2" style={{ marginTop: 12, lineHeight: 1.55, maxWidth: 640 }}>
                        {role.summary}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="flex-none grid place-items-center w-[34px] h-[34px] rounded-[10px] text-[18px] text-text-2"
                      style={{
                        border: "1px solid var(--line-strong)",
                        background: "var(--surface-raised)",
                        transition: "transform .35s",
                        transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                      }}
                    >
                      +
                    </span>
                  </div>

                  <div
                    id={panelId}
                    role="region"
                    aria-label={`${role.role} at ${role.company} — details`}
                    style={{
                      display: "grid",
                      gridTemplateRows: isOpen ? "1fr" : "0fr",
                      opacity: isOpen ? 1 : 0,
                      transition: "grid-template-rows .5s cubic-bezier(.4,0,.2,1), opacity .4s",
                    }}
                  >
                    <div style={{ overflow: "hidden", minHeight: 0 }}>
                      <div style={{ padding: "0 26px 26px" }}>
                        <div style={{ height: 1, background: "var(--line)", marginBottom: 18 }} />
                        <ul className="list-none flex flex-col gap-[11px] m-0 p-0" style={{ marginBottom: 20 }}>
                          {role.responsibilities.map((b, bi) => (
                            <li
                              key={bi}
                              className="relative text-[14.5px] text-text-2"
                              style={{ paddingLeft: 22, lineHeight: 1.6 }}
                            >
                              <span
                                className="absolute rounded-[2px] bg-accent"
                                style={{ left: 0, top: 9, width: 6, height: 6 }}
                              />
                              {b}
                            </li>
                          ))}
                        </ul>
                        <div className="flex flex-wrap gap-2">
                          {role.skills.map((sk) => (
                            <span
                              key={sk}
                              className="font-mono text-[11px] text-text-3"
                              style={{
                                padding: "5px 11px",
                                borderRadius: 7,
                                border: "1px solid var(--line)",
                                background: "var(--surface-raised)",
                              }}
                            >
                              {sk}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
