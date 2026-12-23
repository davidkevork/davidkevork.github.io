/* ==================== Overview and Statement views ====================
   All sections stay mounted; switching is CSS-only via body[data-view],
   which the stylesheet's view selectors key on. #contact and #main are
   anchors, not views, and never flip it. */

import { useLayoutEffect, useState } from "react";

export type View = "overview" | "statement";

export function useHashView(): View {
  const [view, setView] = useState<View>(() =>
    location.hash.slice(1) === "statement" ? "statement" : "overview",
  );

  useLayoutEffect(() => {
    const apply = () => {
      const target = location.hash.slice(1);
      if (target === "contact" || target === "main") return;
      const next: View = target === "statement" ? "statement" : "overview";
      const changed = next !== (document.body.dataset.view || "overview");
      document.body.dataset.view = next;
      setView(next);
      if (changed) {
        (document.getElementById(target) || document.body).scrollIntoView({
          behavior: "instant",
        });
      }
    };
    apply();
    addEventListener("hashchange", apply);
    return () => removeEventListener("hashchange", apply);
  }, []);

  return view;
}
