import { useEffect, useRef } from "react";

const ACCENT = "#f59e0b";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const hexA = (hex: string, a: number) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
};

/**
 * Calm, site-wide ambient background. A single fixed, full-viewport canvas with
 * two very slow, low-opacity accent glows that drift behind the page and
 * parallax gently with scroll. Single-hue (refined cyan) — no aurora, no
 * constellation. Honors `prefers-reduced-motion` (one static frame) and pauses
 * while the tab is hidden.
 */
export function useSiteBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = prefersReducedMotion();
    let W = 0;
    let H = 0;
    let t = 0;
    let raf = 0;
    const DPR = Math.min(window.devicePixelRatio || 1, 2);

    let scrollY = window.scrollY || 0;

    type Orb = { x: number; y: number; r: number; a: number; ph: number };
    let orbs: Orb[] = [];

    const build = () => {
      const m = Math.max(W, H);
      orbs = [
        { x: W * 0.24, y: H * 0.28, r: m * 0.36, a: 0.09, ph: 0 },
        { x: W * 0.8, y: H * 0.7, r: m * 0.3, a: 0.06, ph: 3 },
      ];
    };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      W = r.width;
      H = r.height;
      canvas.width = W * DPR;
      canvas.height = H * DPR;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      build();
    };

    const drawOrbs = () => {
      const par = (scrollY * 0.03) % (H + 1);
      for (const o of orbs) {
        const cx = o.x + (reduce ? 0 : Math.sin(t * 0.006 + o.ph) * W * 0.04);
        const cy =
          o.y + (reduce ? 0 : Math.cos(t * 0.007 + o.ph) * H * 0.04) - par;
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, o.r);
        g.addColorStop(0, hexA(ACCENT, o.a));
        g.addColorStop(1, hexA(ACCENT, 0));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, o.r, 0, 7);
        ctx.fill();
      }
    };

    const draw = () => {
      t++;
      ctx.clearRect(0, 0, W, H);
      drawOrbs();
    };

    const loop = () => {
      draw();
      if (!reduce && !document.hidden) raf = requestAnimationFrame(loop);
    };
    const start = () => {
      cancelAnimationFrame(raf);
      if (reduce) {
        draw();
        return;
      }
      if (!document.hidden) raf = requestAnimationFrame(loop);
    };

    const onScroll = () => {
      scrollY = window.scrollY || 0;
    };
    const onVisibility = () => {
      if (!document.hidden) start();
      else cancelAnimationFrame(raf);
    };

    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    resize();
    start();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return canvasRef;
}
