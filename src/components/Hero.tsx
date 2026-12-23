import React from "react";

const heroStack = [
  "React",
  "TypeScript",
  "Go",
  "Node.js",
  "AWS",
  "Serverless",
  "Microservices",
  "CI/CD",
];

const Hero: React.FC = () => {
  return (
    <header
      id="top"
      className="relative z-[1] min-h-screen flex flex-col items-center justify-center text-center overflow-hidden"
      style={{ padding: "120px 24px 80px" }}
    >
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 42%, transparent, rgba(11,9,7,.55) 78%, #0b0907 100%)",
        }}
      />

      <div className="relative z-[2] max-w-[980px] flex flex-col items-center">
        <div
          className="inline-flex items-center gap-[10px] rounded-full font-mono text-[11.5px] tracking-[1.5px] text-text-3 mb-[30px]"
          style={{
            padding: "7px 15px",
            border: "1px solid var(--line-strong)",
            background: "var(--surface-raised)",
            backdropFilter: "blur(8px)",
          }}
        >
          <span
            className="w-[7px] h-[7px] rounded-full bg-accent"
            style={{
              boxShadow: "0 0 10px var(--color-accent)",
              animation: "dk-pulse 2.4s ease-in-out infinite",
            }}
          />
          MELBOURNE · AUSTRALIA
        </div>

        <h1
          className="font-display font-bold text-ink"
          style={{
            lineHeight: 0.95,
            letterSpacing: "-.035em",
            fontSize: "clamp(50px,9vw,124px)",
            marginBottom: 8,
          }}
        >
          <span className="block">Software engineer.</span>
          <span className="block text-accent">Cloud-native.</span>
          <span className="block">Product-minded.</span>
        </h1>

        <p
          className="text-text-2"
          style={{
            maxWidth: 620,
            margin: "26px auto 0",
            fontSize: "clamp(15px,1.7vw,18.5px)",
            lineHeight: 1.65,
          }}
        >
          I'm <span className="text-ink">David Kevork</span> — a software engineer
          building scalable systems, cloud architecture, and modern product engineering
          across payments, fintech, and high-throughput platforms.
        </p>

        <div className="flex flex-wrap gap-[14px] justify-center mt-10">
          <a href="#experience" className="dk-btn">
            View experience<span style={{ fontSize: 16 }}>→</span>
          </a>
          <a href="#contact" className="dk-btn-ghost">
            Contact me
          </a>
        </div>

        <div className="flex flex-wrap gap-[10px] justify-center mt-[46px]">
          {heroStack.map((t) => (
            <span key={t} className="dk-chip">
              {t}
            </span>
          ))}
        </div>
      </div>

      <a
        href="#about"
        className="dk-hero-scroll absolute bottom-[30px] left-1/2 -translate-x-1/2 z-[2] flex flex-col items-center gap-2 font-mono text-[10px] tracking-[2px] text-muted"
      >
        SCROLL
        <span
          className="relative w-[22px] h-[34px] rounded-[12px] flex justify-center pt-[6px]"
          style={{ border: "1px solid var(--line-strong)" }}
        >
          <span
            className="w-[3px] h-[7px] rounded-[2px] bg-accent"
            style={{ animation: "dk-scrolldot 1.8s ease-in-out infinite" }}
          />
        </span>
      </a>
    </header>
  );
};

export default Hero;
