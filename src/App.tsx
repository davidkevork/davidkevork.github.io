import React from "react";
import SiteBackground from "./components/SiteBackground";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";

const App: React.FC = () => {
  return (
    <div
      id="dk-root"
      className="relative w-full min-h-screen bg-bg"
      style={{
        background:
          "radial-gradient(1200px 800px at 50% -10%, #15110a, #0b0907 60%)",
      }}
    >
      {/* Fixed, site-wide ambient background — calm accent glow + grid + grain */}
      <SiteBackground />

      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Certifications />
      <Contact />
    </div>
  );
};

export default App;
