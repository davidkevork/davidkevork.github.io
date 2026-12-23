import React from "react";
import { useReveal } from "../hooks/useReveal";

const Contact: React.FC = () => {
  const ref = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      id="contact"
      className="relative z-[1] mx-auto"
      style={{ maxWidth: 1140, padding: "110px 32px 70px" }}
    >
      <div
        data-reveal
        className="relative rounded-[26px] overflow-hidden text-center"
        style={{
          border: "1px solid var(--line)",
          background:
            "linear-gradient(160deg,rgb(var(--accent-rgb) / .12),rgba(255,255,255,.02) 55%)",
          padding: "clamp(40px,6vw,80px) 32px",
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(70% 120% at 50% 0%, rgb(var(--accent-rgb) / .14), transparent 60%)",
          }}
        />
        <div className="relative">
          <div className="dk-eyebrow" style={{ marginBottom: 18 }}>
            05 — LET'S TALK
          </div>
          <h2
            className="font-display font-bold text-ink"
            style={{
              fontSize: "clamp(32px,5.5vw,64px)",
              lineHeight: 1.02,
              letterSpacing: "-.02em",
              maxWidth: 760,
              margin: "0 auto 20px",
            }}
          >
            Have a system worth building?{" "}
            <span className="text-accent">Let's build it.</span>
          </h2>
          <p
            className="text-text-2"
            style={{ fontSize: 17, maxWidth: 520, margin: "0 auto 40px", lineHeight: 1.6 }}
          >
            Open to senior engineering roles and ambitious product teams. The fastest way
            to reach me is below.
          </p>
          <div className="flex flex-wrap gap-[14px] justify-center">
            <a
              href="https://www.linkedin.com/in/david-kevork-b629a74a/"
              target="_blank"
              rel="noopener noreferrer"
              className="dk-btn"
              style={{ fontSize: 15, padding: "15px 28px", borderRadius: 13 }}
            >
              LinkedIn ↗
            </a>
            <a
              href="https://github.com/davidkevork"
              target="_blank"
              rel="noopener noreferrer"
              className="dk-btn-ghost"
              style={{ fontSize: 15, padding: "15px 26px", borderRadius: 13 }}
            >
              GitHub ↗
            </a>
          </div>
        </div>
      </div>

      <div
        className="flex items-center justify-between gap-4 flex-wrap font-mono text-[11.5px] text-muted"
        style={{ marginTop: 42 }}
      >
        <span>© {new Date().getFullYear()} David Kevork</span>
      </div>
    </section>
  );
};

export default Contact;
