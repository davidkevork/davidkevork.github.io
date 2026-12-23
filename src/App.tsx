import type { FC } from "react";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Hero from "./components/Hero";
import SiteHeader from "./components/SiteHeader";
import Skills from "./components/Skills";
import Statement from "./components/Statement";
import Work from "./components/Work";
import { useHashView } from "./hooks/useHashView";

/* All sections stay mounted: Overview vs Statement is CSS-only, driven
   by body[data-view] set in useHashView. */
const App: FC = () => {
  const view = useHashView();
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader view={view} />
      <main id="main">
        <Hero />
        <Work />
        <Experience />
        <Skills />
        <Statement />
      </main>
      <Contact />
    </>
  );
};

export default App;
