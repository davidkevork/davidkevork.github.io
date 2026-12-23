/* ==================== Project drawings ====================
   Ported verbatim from david-isometric.html. Each builder returns the
   shapes; drawing() wraps them in a viewBox-fitted <svg>. All six are
   rendered once at module load into SCENE_SVG. */

import {
  ball,
  box,
  coin,
  coins,
  drawing,
  iso,
  patch,
  round,
  tag,
  toPoints,
  track,
  type Material,
} from "./iso";

const SCENES: Record<string, () => string> = {
  calendar() {
    let out =
      box("steel", 30, -6, 0, 8, 8, 30) +
      box("steel", 184, -6, 0, 8, 8, 30) +
      box("wall", 0, 0, 0, 222, 132, 12);
    for (let day = 1; day <= 28; day++) {
      const x = 8 + ((day - 1) % 7) * 30;
      const y = 8 + Math.floor((day - 1) / 7) * 30;
      const color: Material =
        day === 5 ? "coral" : day === 23 ? "teal" : day > 5 && day < 23 ? "sun" : "lot";
      out += box(color, x, y, 12, 26, 26, day === 23 ? 26 : 4);
    }
    return (
      out +
      coin("sun", 51, 111, 38, 9, 5) +
      tag("Picks a date", 141, 21, 16) +
      tag("Charged", 51, 111, 48)
    );
  },
  cost() {
    return (
      box("lot", 0, 0, -10, 186, 80, 10) +
      box("steel", 20, 18, 0, 44, 44, 150) +
      tag("Before", 42, 40, 150) +
      box("teal", 118, 18, 0, 44, 44, 32) +
      `<g opacity=".45">${box("teal", 118, 18, 32, 44, 44, 18)}</g>` +
      tag("After", 140, 40, 50)
    );
  },
  batches() {
    let out = box("steel", 0, 0, -10, 146, 100, 10);
    for (let bx = 0; bx < 3; bx++)
      for (let by = 0; by < 2; by++)
        for (let i = 0; i < 2; i++)
          for (let j = 0; j < 2; j++)
            for (let k = 0; k < 2; k++)
              out += box(
                bx + by * 3 < 4 ? "coral" : "wall",
                10 + bx * 46 + i * 17,
                10 + by * 46 + j * 17,
                k * 17,
                15,
                15,
                15,
              );
    return out;
  },
  flow() {
    const steps = ["Account created", "Plan agreed", "Payment due", "Debit successful"];
    let out = "";
    steps.forEach((step, i) => {
      const x = i * 104;
      if (i) out += box("road", x - 44, 24, 2, 44, 12, 5);
      out += box("lot", x, 0, 0, 60, 60, 10);
      if (i === 0) out += box("blue", x + 20, 20, 10, 20, 20, 24) + ball("sun", x + 30, 30, 45, 10);
      if (i === 1)
        out +=
          box("wall", x + 12, 14, 10, 36, 32, 6) +
          patch("blue", x + 18, 21, 16, 24, 4) +
          patch("blue", x + 18, 29, 16, 24, 4) +
          patch("blue", x + 18, 37, 16, 14, 4);
      if (i === 2) out += coins(x + 30, 30, 10, 14, 4);
      if (i === 3)
        out +=
          box("teal", x + 12, 12, 10, 36, 36, 24) +
          `<polyline class="check" points="${toPoints([
            [x + 20, 30, 34],
            [x + 27, 38, 34],
            [x + 40, 22, 34],
          ])}"/>`;
      const [X, Y] = iso(x, 74).map(round);
      track(X - step.length * 7.6, Y);
      out += `<text class="lbl" x="${X}" y="${Y + 4}" text-anchor="end">${step}</text>`;
    });
    return out;
  },
  agents() {
    let out = box("lot", 0, 0, -10, 336, 120, 10) + box("teal", 8, 8, 0, 40, 104, 34);
    [
      [90, 170, 230],
      [120, 200],
      [80, 150, 248],
    ].forEach((tickets, lane) => {
      const y = 12 + lane * 36;
      out += box("road", 56, y, 0, 222, 26, 5);
      for (const x of tickets) out += box("sun", x, y + 4, 5, 18, 18, 16);
    });
    return (
      out +
      box("teal", 288, 8, 0, 40, 104, 34) +
      tag("David plans", 28, 60, 34) +
      tag("David reviews", 308, 60, 34)
    );
  },
  blocks() {
    const size = 58;
    const letter = (
      text: string,
      kind: "on-dark" | "on-light",
      [X, Y]: [number, number],
      slope: number,
    ) =>
      `<text class="${kind}" style="font-size:33px" text-anchor="middle" transform="matrix(.866 ${slope} 0 1 ${round(X)} ${round(Y)})" x="${size / 2}" y="${size / 2 + 12}">${text}</text>`;
    const block = (
      color: Material,
      kind: "on-dark" | "on-light",
      x: number,
      y: number,
      z: number,
      left = "",
      right = "",
    ) =>
      box(color, x, y, z, size, size, size) +
      (left ? letter(left, kind, iso(x, y + size, z + size), 0.5) : "") +
      (right ? letter(right, kind, iso(x + size, y + size, z + size), -0.5) : "");
    return (
      box("lot", -16, -16, -12, 212, 212, 12) +
      block("steel", "on-dark", 0, 0, 0) +
      block("blue", "on-dark", 0, 0, 58, "あ", "é") +
      block("sun", "on-light", 0, 61, 0, "", "ñ") +
      block("coral", "on-dark", 0, 122, 0, "Я", "ß") +
      block("teal", "on-dark", 61, 0, 0, "Ω") +
      block("wall", "on-light", 122, 0, 0, "語", "한")
    );
  },
};

export const SCENE_SVG: Record<string, string> = Object.fromEntries(
  Object.entries(SCENES).map(([name, build]) => [name, drawing(build)]),
);
