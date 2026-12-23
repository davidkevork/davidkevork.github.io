import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "About", href: "#about", id: "about" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Projects", href: "#work", id: "work" },
  { label: "Certifications", href: "#certs", id: "certs" },
];

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: highlight the nav link for the section in view.
  useEffect(() => {
    const sections = navItems
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const solid = scrolled || menuOpen;

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex flex-col items-center"
      style={{
        transition: "background .4s, backdrop-filter .4s, border-color .4s",
        borderBottom: `1px solid ${solid ? "var(--line)" : "transparent"}`,
        background: solid ? "rgba(8,12,22,.72)" : "transparent",
        backdropFilter: solid ? "blur(14px)" : "none",
        WebkitBackdropFilter: solid ? "blur(14px)" : "none",
      }}
    >
      <div className="w-full max-w-[1200px] flex items-center justify-between px-8 py-[18px]">
        <a href="#top" className="flex items-center gap-3">
          <span
            className="grid place-items-center w-[34px] h-[34px] rounded-[9px] font-display font-bold text-[15px]"
            style={{
              color: "var(--btn-ink)",
              background: "var(--color-accent)",
              boxShadow: "0 0 18px -4px var(--accent-glow)",
            }}
          >
            DK
          </span>
          <span className="font-display font-semibold text-[15px] tracking-[.2px] text-ink">
            David Kevork
          </span>
        </a>

        <div className="flex items-center gap-[34px]">
          <div className="dk-nav-links flex items-center gap-[30px]">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-[13.5px] tracking-[.2px] transition-colors"
                  style={{ color: isActive ? "var(--color-accent-bright)" : "var(--color-text-3)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#ffffff")}
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = isActive
                      ? "var(--color-accent-bright)"
                      : "var(--color-text-3)")
                  }
                >
                  {item.label}
                </a>
              );
            })}
          </div>
          <a
            href="#contact"
            className="dk-nav-cta font-mono text-[12px] font-medium tracking-[.3px] text-text px-[18px] py-[9px] rounded-full"
            style={{
              border: "1px solid var(--line-strong)",
              background: "var(--surface-raised)",
              transition: "border-color .25s, box-shadow .25s, background .25s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "rgb(var(--accent-rgb) / .45)";
              e.currentTarget.style.background = "rgb(var(--accent-rgb) / .07)";
              e.currentTarget.style.boxShadow = "0 0 20px -6px var(--accent-glow)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--line-strong)";
              e.currentTarget.style.background = "var(--surface-raised)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            Get in touch
          </a>

          <button
            type="button"
            className="dk-nav-mobile-btn items-center justify-center w-10 h-10 rounded-[10px] text-text cursor-pointer"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="dk-mobile-menu"
            onClick={() => setMenuOpen((o) => !o)}
            style={{
              border: "1px solid var(--line-strong)",
              background: "var(--surface-raised)",
            }}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="dk-mobile-menu"
          className="w-full max-w-[1200px] flex flex-col gap-1 px-6 pt-2 pb-5"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="font-display font-medium text-[16px] text-text-2 px-[6px] py-3"
              style={{ borderBottom: "1px solid var(--line)" }}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-3 text-center font-mono text-[13px] font-medium px-[18px] py-3 rounded-[11px]"
            style={{ color: "var(--btn-ink)", background: "var(--color-accent)" }}
          >
            Get in touch
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
