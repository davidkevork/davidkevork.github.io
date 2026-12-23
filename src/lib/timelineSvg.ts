/* ==================== Career timeline, drawn to scale ====================
   Ported verbatim from david-isometric.html. A function rather than a
   constant because it reads the clock. Bars carry .bar/data-name hooks
   for Timeline.tsx's press + active syncing. */

import type { Job } from "../data/jobs";
import { box, drawing, flatText, iso, patch } from "./iso";

const toMonth = (value: string): number => {
  const [year, month] = value.split("-").map(Number);
  return year * 12 + month - 1;
};

const FIRST_MONTH = toMonth("2017-09");

export function buildTimeline(jobs: Job[], today: Date): string {
  const lastMonth = today.getFullYear() * 12 + today.getMonth() + 1;
  return drawing(() => {
    const length = 450;
    const perMonth = length / (lastMonth - FIRST_MONTH);
    let out = box("lot", 0, 0, -14, length, 184, 14);
    for (let year = 2018; year <= today.getFullYear(); year++) {
      const x = (year * 12 - FIRST_MONTH) * perMonth;
      if (x > length - 20) break;
      out += patch("road", x, 0, 0, 1.5, 184) + flatText(String(year), x, 204, -14, "lbl", "middle", 14);
      iso(x, 216, -14);
    }
    [...jobs].reverse().forEach((job, lane) => {
      const { name, color, text, from, to } = job;
      const x = (toMonth(from) - FIRST_MONTH) * perMonth;
      const width = ((to ? toMonth(to) + 1 : lastMonth) - toMonth(from)) * perMonth;
      const y = 8 + lane * 45;
      const label =
        width < 70
          ? flatText(name, x - 8, y + 20, 0, "lbl", "end")
          : flatText(name, x + width / 2, y + 20, 28, text, "middle", width < 100 ? 13 : 15);
      out += `<g class="bar" data-name="${name}" role="button" tabindex="0" aria-label="Show ${name}">${box(color, x, y, 0, width, 30, 28)}${label}</g>`;
    });
    return out;
  });
}
