import React from "react";
import { useSiteBackground } from "../hooks/useSiteBackground";

/**
 * Fixed, full-viewport ambient background behind the whole page: a calm animated
 * canvas (two slow accent glows) plus a static accent glow, a masked fine grid,
 * and a faint film-grain overlay for texture. All layers ignore pointer events.
 */
const SiteBackground: React.FC = () => {
  const canvasRef = useSiteBackground();

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 w-full h-full pointer-events-none z-0"
      />
      {/* Static accent glow — top-right anchor */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(900px 600px at 80% -8%, rgb(var(--accent-rgb) / .12), transparent 60%),radial-gradient(700px 700px at 8% 92%, rgb(var(--accent-rgb) / .06), transparent 60%)",
        }}
      />
      {/* Masked fine grid */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.03) 1px,transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(120% 90% at 50% 0%, #000 35%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(120% 90% at 50% 0%, #000 35%, transparent 80%)",
        }}
      />
      {/* Faint film grain */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          opacity: 0.035,
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </>
  );
};

export default SiteBackground;
