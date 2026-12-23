/* ==================== The town ====================
   Ported verbatim from david-isometric.html. Landmarks carry the same
   class/data hooks the stylesheet and useTown() expect. Rendered once at
   module load into TOWN_SVG. */

import { TOWN, type TownKey } from "../data/town";
import {
  box,
  coin,
  coins,
  drawing,
  face,
  paint,
  patch,
  roof,
  sign,
  tag,
  tree,
  windows,
} from "./iso";

const landmark = (key: TownKey, at: [number, number, number], shapes: string): string =>
  `<g class="landmark" data-key="${key}" role="button" tabindex="0" aria-label="${TOWN[key].name}">` +
  `<g class="lift">${shapes}${tag(TOWN[key].name, ...at)}</g></g>`;

function buildTown(): string {
  return drawing(() => {
    let out = box("ground", 0, 0, -20, 460, 460, 20);

    /* Roads */
    out += patch("road", 205, 0, 0, 50, 460) + patch("road", 0, 205, 0, 460, 50);
    for (let i = 0; i < 10; i++) {
      const at = i * 46 + 13;
      if (at > 180 && at < 260) continue;
      out += patch("lot", 228, at, 0, 4, 20) + patch("lot", at, 228, 0, 20, 4);
    }

    /* Back block */
    out += patch("lot", 18, 18, 0, 176, 172);
    out += landmark(
      "indebted",
      [80, 80, 196],
      box("blue", 35, 35, 0, 90, 90, 180) +
        windows(35, 35, 0, 90, 90, 180, 3, 7) +
        coin("sun", 80, 80, 180, 26, 12) +
        box("teal", 125, 50, 0, 58, 70, 84) +
        windows(125, 50, 0, 58, 70, 84, 2, 4) +
        box("wall", 45, 125, 0, 70, 54, 54) +
        windows(45, 125, 0, 70, 54, 54, 3, 2),
    );

    /* Left block */
    out += tree(24, 272) + patch("lot", 30, 278, 0, 160, 80);
    let racks = "";
    for (let i = 0; i < 3; i++) {
      const x = 42 + i * 48;
      racks += box("steel", x, 286, 0, 40, 62, 92);
      for (let light = 0; light < 5; light++) {
        racks += sign((light + i) % 3 ? "teal" : "sun", x + 6, 348, 14 + light * 15, 28, 5);
      }
    }
    out += landmark("aws", [110, 317, 92], racks);
    out += landmark(
      "smartcash",
      [100, 424, 50],
      coins(54, 404, 0, 19, 4) + coins(100, 424, 0, 19, 6) + coins(148, 404, 0, 19, 3),
    );
    out += tree(188, 440);

    /* The coin that rolls to each building */
    out += `<g id="coin">${coin("sun", 0, 0, 0, 13, 7)}</g>`;

    /* Right block */
    out += patch("lot", 266, 24, 0, 184, 72);
    out += landmark(
      "fidel",
      [357, 58, 108],
      box("steel", 275, 34, 0, 165, 50, 14) +
        box("coral", 285, 52, 14, 145, 12, 92) +
        sign("sun", 299, 64, 66, 26, 20) +
        sign("wall", 299, 64, 42, 98, 7) +
        sign("wall", 299, 64, 29, 58, 7),
    );
    out += tree(440, 122);
    out += landmark(
      "nimo",
      [340, 156, 72],
      box("wall", 300, 125, 0, 80, 62, 44) +
        roof("teal", 300, 125, 44, 80, 62, 27) +
        sign("coral", 332, 187, 0, 16, 28) +
        face("win lit", [
          [308, 187, 14],
          [322, 187, 14],
          [322, 187, 28],
          [308, 187, 28],
        ]) +
        face("win lit", [
          [358, 187, 14],
          [372, 187, 14],
          [372, 187, 28],
          [358, 187, 28],
        ]) +
        face("win lit", [
          [380, 146, 14],
          [380, 166, 14],
          [380, 166, 30],
          [380, 146, 30],
        ]),
    );
    out += tree(440, 184);

    /* Front block */
    out += tree(276, 276) + patch("lot", 288, 288, 0, 146, 116);
    out += landmark(
      "tml",
      [361, 346, 112],
      box("teal", 300, 300, 0, 120, 92, 18) +
        box("coral", 306, 304, 18, 108, 84, 16) +
        box("sun", 310, 308, 34, 98, 76, 16) +
        box("wall", 320, 340, 62, 82, 12, 48) +
        sign("blue", 335, 352, 82, 10, 10) +
        sign("blue", 355, 352, 82, 10, 10) +
        sign("blue", 375, 352, 82, 10, 10) +
        paint(
          "wall",
          face("fl", [
            [332, 352, 62],
            [350, 352, 62],
            [334, 352, 51],
          ]),
        ),
    );
    out += tree(440, 276) + tree(276, 440) + tree(440, 440);
    return out;
  });
}

export const TOWN_SVG = buildTown();
