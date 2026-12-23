import { useEffect, useMemo, useRef } from "react";
import type { FC } from "react";
import { JOBS } from "../data/jobs";
import { buildTimeline } from "../lib/timelineSvg";
import { onPress } from "../lib/onPress";

/* Sticky timeline to the left of the job list. Bars are generated HTML;
   press handlers and the active class are imperative, like the town.
   The markup object is memoized so React never resets innerHTML (which
   would detach the bar listeners). */
const Timeline: FC<{ openJob: string | null; onOpen: (name: string) => void }> = ({
  openJob,
  onOpen,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const markup = useMemo(() => ({ __html: buildTimeline(JOBS, new Date()) }), []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const cleanups = Array.from(container.querySelectorAll<SVGGElement>(".bar"), (bar) =>
      onPress(bar, () => onOpen(bar.dataset.name!)),
    );
    return () => cleanups.forEach((cleanup) => cleanup());
  }, [onOpen]);

  useEffect(() => {
    containerRef.current
      ?.querySelectorAll<SVGGElement>(".bar")
      .forEach((bar) => bar.classList.toggle("active", bar.dataset.name === openJob));
  }, [openJob]);

  return <div className="scene" ref={containerRef} dangerouslySetInnerHTML={markup} />;
};

export default Timeline;
