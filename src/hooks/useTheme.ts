/* ==================== Light and dark theme ====================
   The pre-hydration script in index.html may have set data-theme=dark
   before React runs; initial state reads it rather than localStorage. */

import { useCallback, useEffect, useState } from "react";

const readInitial = () => document.documentElement.dataset.theme === "dark";

export function useTheme() {
  const [dark, setDark] = useState(readInitial);

  useEffect(() => {
    document
      .querySelector('meta[name=theme-color]')
      ?.setAttribute("content", dark ? "#0d182c" : "#b5d9ee");
  }, [dark]);

  const toggle = useCallback(() => {
    setDark((prev) => {
      const next = prev ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch {
        /* localStorage can be unavailable (private mode); non-fatal */
      }
      return next === "dark";
    });
  }, []);

  const label = dark ? "Switch to light theme" : "Switch to dark theme";
  return { dark, toggle, label };
}
