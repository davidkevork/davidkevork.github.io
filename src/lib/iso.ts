/* ==================== Isometric drawing tools ====================
   Ported verbatim from david-isometric.html.
   x runs down to the right, y runs down to the left, z is height. */

const COS = Math.cos(Math.PI / 6);

/* Bounds of everything drawn so far, for the viewBox. */
let bounds = [0, 0, 0, 0];

type Bounds = [number, number, number, number];

export function track(X: number, Y: number): [number, number] {
  bounds = [
    Math.min(bounds[0], X),
    Math.min(bounds[1], Y),
    Math.max(bounds[2], X),
    Math.max(bounds[3], Y),
  ];
  return [X, Y];
}

export const iso = (x: number, y: number, z = 0): [number, number] =>
  track((x - y) * COS, (x + y) / 2 - z);

export const round = (n: number) => Math.round(n * 10) / 10;

type Point3 = [number, number, number];

/* Face classes: top, left, right; plus window fills. */
export type FaceKind = "ft" | "fl" | "fr" | "win" | "win lit";

/* Materials, mapped to --m-* custom properties by paint(). */
export type Material =
  | "ground"
  | "road"
  | "lot"
  | "blue"
  | "coral"
  | "sun"
  | "teal"
  | "wall"
  | "steel"
  | "tree";

export function toPoints(list: Point3[]): string {
  return list
    .map((point) => iso(...point).map(round).join())
    .join(" ");
}

export function face(kind: FaceKind, list: Point3[]): string {
  return `<polygon class="${kind}" points="${toPoints(list)}"/>`;
}

export function paint(color: Material, shapes: string): string {
  return `<g style="--c:var(--m-${color})">${shapes}</g>`;
}

/* Runs build() with fresh bounds and wraps the result in an <svg> whose
   viewBox hugs everything drawn. Builders must run synchronously. */
export function drawing(build: () => string): string {
  bounds = [Infinity, Infinity, -Infinity, -Infinity] as unknown as Bounds;
  const shapes = build();
  const [left, top, right, bottom] = bounds;
  return `<svg viewBox="${[left - 6, top - 6, right - left + 12, bottom - top + 12]
    .map(round)
    .join(" ")}">${shapes}</svg>`;
}

export const box = (
  color: Material,
  x: number,
  y: number,
  z: number,
  w: number,
  d: number,
  h: number,
): string =>
  paint(
    color,
    face("fr", [
      [x + w, y, z],
      [x + w, y + d, z],
      [x + w, y + d, z + h],
      [x + w, y, z + h],
    ]) +
      face("fl", [
        [x, y + d, z],
        [x + w, y + d, z],
        [x + w, y + d, z + h],
        [x, y + d, z + h],
      ]) +
      face("ft", [
        [x, y, z + h],
        [x + w, y, z + h],
        [x + w, y + d, z + h],
        [x, y + d, z + h],
      ]),
  );

/* A flat patch on the ground */
export const patch = (
  color: Material,
  x: number,
  y: number,
  z: number,
  w: number,
  d: number,
): string =>
  paint(
    color,
    face("ft", [
      [x, y, z],
      [x + w, y, z],
      [x + w, y + d, z],
      [x, y + d, z],
    ]),
  );

/* A flat patch on a left-facing wall */
export const sign = (
  color: Material,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
): string =>
  paint(
    color,
    face("ft", [
      [x, y, z],
      [x + w, y, z],
      [x + w, y, z + h],
      [x, y, z + h],
    ]),
  );

export const roof = (
  color: Material,
  x: number,
  y: number,
  z: number,
  w: number,
  d: number,
  rise: number,
): string =>
  paint(
    color,
    face("ft", [
      [x, y, z],
      [x + w, y, z],
      [x + w, y + d / 2, z + rise],
      [x, y + d / 2, z + rise],
    ]) +
      face("fl", [
        [x, y + d, z],
        [x + w, y + d, z],
        [x + w, y + d / 2, z + rise],
        [x, y + d / 2, z + rise],
      ]) +
      face("fr", [
        [x + w, y, z],
        [x + w, y + d, z],
        [x + w, y + d / 2, z + rise],
      ]),
  );

export function coin(
  color: Material,
  x: number,
  y: number,
  z: number,
  r: number,
  h: number,
): string {
  const [X, Y] = iso(x, y, z);
  const rx = r * 1.225;
  const ry = r * 0.707;
  track(X - rx, Y - h - ry);
  track(X + rx, Y + ry);
  return paint(
    color,
    `<path class="fl" d="M${round(X - rx)} ${round(Y - h)}V${round(Y)}A${round(rx)} ${round(ry)} 0 0 0 ${round(X + rx)} ${round(Y)}V${round(Y - h)}Z"/>` +
      `<ellipse class="ft" cx="${round(X)}" cy="${round(Y - h)}" rx="${round(rx)}" ry="${round(ry)}"/>`,
  );
}

export const coins = (
  x: number,
  y: number,
  z: number,
  r: number,
  count: number,
): string =>
  Array.from({ length: count }, (_, i) =>
    coin("sun", x, y, z + i * 8, r, 6.5),
  ).join("");

export function ball(color: Material, x: number, y: number, z: number, r: number): string {
  const [X, Y] = iso(x, y, z);
  track(X - r, Y - r);
  return paint(
    color,
    `<circle class="fl" cx="${round(X)}" cy="${round(Y)}" r="${r}"/>` +
      `<circle class="ft" cx="${round(X - r * 0.22)}" cy="${round(Y - r * 0.24)}" r="${round(r * 0.68)}"/>`,
  );
}

export const tree = (x: number, y: number): string =>
  box("steel", x - 2, y - 2, 0, 4, 4, 12) + ball("tree", x, y, 24, 14);

/* Windows on both visible walls. About two in three light up at night. */
export function windows(
  x: number,
  y: number,
  z: number,
  w: number,
  d: number,
  h: number,
  columns: number,
  rows: number,
): string {
  let out = "";
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const low = z + (h * (row + 0.3)) / rows;
      const high = low + ((h / rows) * 0.46);
      const x1 = x + (w * (column + 0.25)) / columns;
      const x2 = x1 + ((w / columns) * 0.5);
      const y1 = y + (d * (column + 0.25)) / columns;
      const y2 = y1 + ((d / columns) * 0.5);
      const lit = (n: number): FaceKind => (n % 3 ? "win lit" : "win");
      out += face(
        lit(row * 7 + column * 5),
        [
          [x1, y + d, low],
          [x2, y + d, low],
          [x2, y + d, high],
          [x1, y + d, high],
        ],
      );
      out += face(
        lit(row * 5 + column * 7 + 1),
        [
          [x + w, y1, low],
          [x + w, y2, low],
          [x + w, y2, high],
          [x + w, y1, high],
        ],
      );
    }
  }
  return out;
}

/* Label pointing at a spot, used on landmarks and scene callouts. */
export function tag(text: string, x: number, y: number, z: number): string {
  const [X, Y] = iso(x, y, z).map(round);
  const width = text.length * 7.7 + 20;
  track(X - width / 2, Y - 34);
  track(X + width / 2, Y);
  return (
    `<g class="tag"><line x1="${X}" y1="${Y - 10}" x2="${X}" y2="${Y}"/>` +
    `<rect x="${round(X - width / 2)}" y="${round(Y - 34)}" width="${round(width)}" height="25" rx="6"/>` +
    `<text x="${X}" y="${round(Y - 17)}">${text}</text></g>`
  );
}

/* Text lying flat on the ground, reading along x */
export function flatText(
  text: string,
  x: number,
  y: number,
  z: number,
  kind: "lbl" | "on-dark" | "on-light",
  anchor: "middle" | "end" = "middle",
  size = 15,
): string {
  const [X, Y] = iso(x, y, z).map(round);
  return `<text class="${kind}" style="font-size:${size}px" text-anchor="${anchor}" transform="matrix(.866 .5 -.866 .5 ${X} ${Y})">${text}</text>`;
}
