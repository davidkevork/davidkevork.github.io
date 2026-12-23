import type { FC } from "react";
import type { View } from "../hooks/useHashView";
import { useTheme } from "../hooks/useTheme";
import { EXTERNAL_LINK_PROPS } from "../lib/linkify";

const SiteHeader: FC<{ view: View }> = ({ view }) => {
  const { toggle, label } = useTheme();
  return (
    <div className="site">
      <div className="inner">
        <a className="name" href="#overview">
          David Kevork
        </a>
        <div className="switch" role="group" aria-label="View">
          <a href="#overview" aria-current={view === "overview" ? "page" : undefined}>
            Overview
          </a>
          <a href="#statement" aria-current={view === "statement" ? "page" : undefined}>
            Statement
          </a>
        </div>
        <nav aria-label="Main">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="https://github.com/davidkevork" {...EXTERNAL_LINK_PROPS}>
            GitHub
          </a>
        </nav>
        <button type="button" className="theme" onClick={toggle} aria-label={label} title={label}>
          <svg className="moon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.500 10.500Z" />
          </svg>
          <svg className="sun" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.400 1.400M17.600 17.600 19 19M5 19l1.400-1.400M17.600 6.400 19 5" />
          </svg>
        </button>
        <a className="button" href="#contact">
          Contact
        </a>
      </div>
    </div>
  );
};

export default SiteHeader;
