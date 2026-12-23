/* ==================== Town interactivity ====================
   The town SVG is injected HTML, so landmark active classes and the coin
   are driven imperatively — exactly like the source. Landmark presses
   are delegated with native listeners (source onPress semantics). */

import { useCallback, useEffect, useRef } from "react";
import type { RefObject } from "react";
import { TOWN, type TownKey } from "../data/town";
import { iso, round } from "../lib/iso";
import { onPress } from "../lib/onPress";

type Stop = [number, number];

/* InDebted's stop, matching the source's initial coinAt. */
const INITIAL_COIN: Stop = [230, 100];

const placeCoin = ([x, y]: Stop): string => {
  const [X, Y] = iso(x, y);
  return `translate(${round(X)}px, ${round(Y)}px)`;
};

export interface TownController {
  containerRef: RefObject<HTMLDivElement | null>;
  visit: (key?: TownKey) => void;
}

export function useTown(onLandmark?: (key: TownKey) => void): TownController {
  const containerRef = useRef<HTMLDivElement>(null);
  const coinAtRef = useRef<Stop>(INITIAL_COIN);
  /* The in-flight coin flight, cancelled when a new destination is picked
     so two animations never fight over the transform. */
  const flightRef = useRef<Animation | null>(null);

  useEffect(() => {
    const coin = containerRef.current?.querySelector("#coin");
    if (coin) (coin as SVGGElement).style.transform = placeCoin(coinAtRef.current);
  }, []);

  const visit = useCallback((key?: TownKey) => {
    const container = containerRef.current;
    if (!container) return;
    container
      .querySelectorAll<SVGGElement>(".landmark")
      .forEach((place) => place.classList.toggle("active", place.dataset.key === key));
    if (!key) return;
    const to = TOWN[key].stop;
    const from = coinAtRef.current;
    if (to[0] === from[0] && to[1] === from[1]) return;
    const straight = to[0] === from[0] || to[1] === from[1];
    const route: Stop[] = straight ? [from, to] : [from, [230, 230], to];
    const coin = container.querySelector("#coin");
    if (coin) (coin as SVGGElement).style.transform = placeCoin(to);
    flightRef.current?.cancel();
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      flightRef.current =
        coin?.animate(
          route.map((point) => ({ transform: placeCoin(point) })),
          { duration: route.length * 330, easing: "ease-in-out" },
        ) ?? null;
    }
    coinAtRef.current = to;
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !onLandmark) return;
    const cleanups = Array.from(
      container.querySelectorAll<SVGGElement>(".landmark"),
      (place) => onPress(place, () => onLandmark(place.dataset.key as TownKey)),
    );
    return () => cleanups.forEach((cleanup) => cleanup());
  }, [onLandmark]);

  return { containerRef, visit };
}
