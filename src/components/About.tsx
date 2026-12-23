import React from "react";
import profile from "../assets/profile.webp";
import { useReveal } from "../hooks/useReveal";

const stats = [
  { value: "6+ yrs", label: "Payments & fintech" },
  { value: "3× AWS", label: "Certified" },
  { value: "LATAM + UAE", label: "Market launches" },
  { value: "End-to-end", label: "Spec to production" },
];

const stack = [
  "React",
  "TypeScript",
  "Go",
  "Node.js",
  "AWS",
  "Serverless",
  "Microservices",
  "CI/CD",
  "Terraform",
  "PostgreSQL",
  "DynamoDB",
  "REST APIs",
];

const cornerBase: React.CSSProperties = {
  position: "absolute",
  width: 18,
  height: 18,
  opacity: 0.8,
  borderColor: "var(--color-accent)",
};

const About: React.FC = () => {
  const ref = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      id="about"
      className="relative z-[1] mx-auto"
      style={{ maxWidth: 1140, padding: "110px 32px" }}
    >
      <div data-reveal className="dk-eyebrow mb-[14px]">
        01 — PROFILE
      </div>

      <div className="dk-two-col dk-about-col">
        {/* Portrait */}
        <div data-reveal className="relative">
          <div
            className="absolute rounded-[20px]"
            style={{
              inset: -1,
              background:
                "linear-gradient(135deg,var(--color-accent),transparent 55%)",
              opacity: 0.5,
              filter: "blur(2px)",
            }}
          />
          <div
            className="relative rounded-[19px] overflow-hidden"
            style={{ border: "1px solid var(--line)", background: "#15110b" }}
          >
            <img
              src={profile}
              alt="David Kevork"
              loading="lazy"
              decoding="async"
              width={900}
              height={1125}
              className="block w-full h-full object-cover"
              style={{
                aspectRatio: "4/5",
                objectPosition: "50% 30%",
                filter: "grayscale(.55) contrast(1.06) brightness(.92)",
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(150deg,rgb(var(--accent-rgb) / .34),transparent 55%)",
                mixBlendMode: "color",
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg,transparent 50%,rgba(5,7,13,.92))",
              }}
            />
            <div className="absolute left-[18px] bottom-4 font-mono text-[11px] tracking-[.6px] text-text-2">
              Melbourne, AU · GMT+10
            </div>
            <span style={{ ...cornerBase, top: 12, left: 12, borderTop: "2px solid var(--color-accent)", borderLeft: "2px solid var(--color-accent)" }} />
            <span style={{ ...cornerBase, top: 12, right: 12, borderTop: "2px solid var(--color-accent)", borderRight: "2px solid var(--color-accent)" }} />
            <span style={{ ...cornerBase, bottom: 12, left: 12, borderBottom: "2px solid var(--color-accent)", borderLeft: "2px solid var(--color-accent)" }} />
            <span style={{ ...cornerBase, bottom: 12, right: 12, borderBottom: "2px solid var(--color-accent)", borderRight: "2px solid var(--color-accent)" }} />
          </div>
        </div>

        {/* Copy */}
        <div>
          <h2
            data-reveal
            className="font-display font-bold text-ink"
            style={{
              fontSize: "clamp(30px,4vw,46px)",
              lineHeight: 1.05,
              letterSpacing: "-.02em",
              marginBottom: 22,
            }}
          >
            Engineering with depth,
            <br />
            shipping with intent.
          </h2>
          <p
            data-reveal
            className="text-text-2"
            style={{ fontSize: 16, lineHeight: 1.7, marginBottom: 16, maxWidth: 560 }}
          >
            Results-driven software engineer with a track record across{" "}
            <span className="text-ink">AWS, Node.js, Go, and CI/CD</span> —
            integrating complex systems, hardening security, and shipping product that
            holds up under real-world scale.
          </p>
          <p
            data-reveal
            className="text-text-2"
            style={{ fontSize: 16, lineHeight: 1.7, marginBottom: 34, maxWidth: 560 }}
          >
            Equally at home in the architecture and the details. I care about clean
            systems, reliable delivery, and code the next engineer is glad to inherit.
          </p>

          <div data-reveal className="dk-stats-grid" style={{ marginBottom: 30 }}>
            {stats.map((s) => (
              <div
                key={s.label}
                className="relative rounded-[14px] overflow-hidden"
                style={{
                  padding: 18,
                  border: "1px solid var(--line)",
                  background:
                    "linear-gradient(160deg,rgba(255,255,255,.045),rgba(255,255,255,.015))",
                }}
              >
                <div className="font-display font-bold text-accent" style={{ fontSize: 22 }}>
                  {s.value}
                </div>
                <div className="text-text-3" style={{ fontSize: 13, marginTop: 4 }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>

          <div data-reveal>
            <div className="font-mono text-[11px] tracking-[2px] text-muted mb-3">
              CORE STACK
            </div>
            <div className="flex flex-wrap gap-[9px]">
              {stack.map((t) => (
                <span key={t} className="dk-chip">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
