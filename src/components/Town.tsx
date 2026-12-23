import type { FC, RefObject } from "react";
import { TOWN_SVG } from "../lib/townSvg";

/* Hoisted so the dangerouslySetInnerHTML prop is referentially stable:
   React 19 resets innerHTML whenever this prop object changes identity,
   which would wipe the coin transform, landmark classes and listeners. */
const TOWN_MARKUP = { __html: TOWN_SVG };

/* The town SVG is generated string HTML (class hooks, imperative coin
   control), injected once. Landmark interactions live in useTown(). */
const Town: FC<{ containerRef: RefObject<HTMLDivElement | null> }> = ({ containerRef }) => (
  <div className="town">
    <div ref={containerRef} dangerouslySetInnerHTML={TOWN_MARKUP} />
    <p>Pick a building to see David's part in it.</p>
  </div>
);

export default Town;
