import React from "react";
import { certifications } from "../data/certifications";
import { useReveal } from "../hooks/useReveal";

const tiltMove = (e: React.MouseEvent<HTMLElement>) => {
  const t = e.currentTarget;
  const r = t.getBoundingClientRect();
  const px = (e.clientX - r.left) / r.width - 0.5;
  const py = (e.clientY - r.top) / r.height - 0.5;
  t.style.transform = `perspective(800px) rotateX(${-py * 6}deg) rotateY(${px * 6}deg) translateY(-3px)`;
  t.style.borderColor = "rgb(var(--accent-rgb) / .32)";
  t.style.boxShadow = "0 22px 60px -24px var(--accent-glow)";
};

const tiltLeave = (e: React.MouseEvent<HTMLElement>) => {
  const t = e.currentTarget;
  t.style.transform = "none";
  t.style.borderColor = "var(--line)";
  t.style.boxShadow = "none";
};

const Certifications: React.FC = () => {
  const ref = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      id="certs"
      className="relative z-[1] mx-auto"
      style={{ maxWidth: 1140, padding: "90px 32px" }}
    >
      <div data-reveal className="dk-eyebrow mb-[14px]">
        04 — CREDENTIALS
      </div>
      <div
        data-reveal
        className="flex items-end justify-between gap-5 flex-wrap"
        style={{ marginBottom: 42 }}
      >
        <h2
          className="font-display font-bold text-ink"
          style={{ fontSize: "clamp(30px,4vw,46px)", letterSpacing: "-.02em" }}
        >
          Certified, three times over
        </h2>
        <span className="font-mono text-[12px] text-muted">AWS · verified credentials</span>
      </div>

      <div className="dk-certs-grid">
        {certifications.map((c) => (
          <a
            key={c.url}
            href={c.url}
            target="_blank"
            rel="noopener noreferrer"
            data-reveal
            onMouseMove={tiltMove}
            onMouseLeave={tiltLeave}
            className="relative block rounded-[18px] overflow-hidden"
            style={{
              border: "1px solid var(--line)",
              background:
                "linear-gradient(165deg,rgba(255,255,255,.045),rgba(255,255,255,.015))",
              padding: "26px 24px",
              transition: "border-color .3s, box-shadow .3s, transform .2s",
            }}
          >
            <div className="flex items-center justify-between" style={{ marginBottom: 40 }}>
              <div
                className="grid place-items-center w-[54px] h-[54px] rounded-[13px]"
                style={{
                  background: "rgb(var(--accent-rgb) / .14)",
                  border: "1px solid var(--line-strong)",
                }}
              >
                <span className="font-display font-bold text-[16px] tracking-[.5px] text-accent">
                  aws
                </span>
              </div>
              <span
                className="font-mono text-[10px] tracking-[1px] text-accent rounded-full"
                style={{
                  padding: "5px 10px",
                  border: "1px solid rgb(var(--accent-rgb) / .3)",
                  background: "rgb(var(--accent-rgb) / .06)",
                }}
              >
                {c.tier}
              </span>
            </div>
            <h3
              className="font-display font-semibold text-[18px] text-ink"
              style={{ lineHeight: 1.25, marginBottom: 8, minHeight: 46 }}
            >
              {c.shortTitle}
            </h3>
            <div className="text-[13px] text-text-3" style={{ marginBottom: 18 }}>
              Amazon Web Services
            </div>
            <div style={{ height: 1, background: "var(--line)", marginBottom: 14 }} />
            <div className="flex justify-between font-mono text-[11px] text-muted">
              <span>Issued {c.issued}</span>
              <span>Exp {c.expires}</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Certifications;
