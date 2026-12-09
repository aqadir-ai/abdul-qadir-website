"use client";

import { useEffect, useState } from "react";

const NAV = [
  { href: "#about", id: "about", label: "About" },
  { href: "#research", id: "research", label: "Research" },
  { href: "#publications", id: "publications", label: "Publications" },
  { href: "#experience", id: "experience", label: "Experience" },
  { href: "#education", id: "education", label: "Education" },
  { href: "#conferences", id: "conferences", label: "Conferences" },
  { href: "#skills", id: "skills", label: "Skills" },
  { href: "#gallery", id: "gallery", label: "Gallery" },
  { href: "#contact", id: "contact", label: "Contact" },
];

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      setShowTop(window.scrollY > 500);
      const sections = document.querySelectorAll("section[id]");
      let current = "home";
      sections.forEach((section) => {
        const top = (section as HTMLElement).offsetTop - 120;
        if (window.scrollY >= top) current = section.id;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <>
      <nav className={`navbar${scrolled ? " scrolled" : ""}`} id="navbar">
        <div className="nav-container">
          <a href="#home" className="nav-logo" onClick={closeMenu}>
            Home
          </a>
          <button
            className="nav-toggle"
            aria-label="Toggle navigation menu"
            onClick={() => setOpen((value) => !value)}
          >
            <i className={`fas ${open ? "fa-times" : "fa-bars"}`} />
          </button>
          <ul className={`nav-links${open ? " active" : ""}`} id="navLinks">
            {NAV.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className={active === item.id ? "active" : undefined}
                  onClick={closeMenu}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      {children}
      <footer className="footer">
        <div className="footer-container">
          <p>
            &copy; 2026 Abdul Qadir · PhD, Computer Science and Mathematics Security ·{" "}
            <a href="https://www.urv.cat" target="_blank" rel="noreferrer">
              Universitat Rovira i Virgili
            </a>
          </p>
        </div>
      </footer>
      <button
        className={`scroll-top${showTop ? " visible" : ""}`}
        aria-label="Scroll to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <i className="fas fa-arrow-up" />
      </button>
    </>
  );
}
