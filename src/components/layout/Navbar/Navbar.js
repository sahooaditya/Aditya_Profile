import React, { useEffect, useRef, useState } from "react";
import { FiDownload, FiMoon, FiSun } from "react-icons/fi";
import { navItems, profile } from "../../../data/portfolioData";
import "./Navbar.css";

const Navbar = ({ theme, onThemeToggle }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const menuToggleRef = useRef(null);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 32);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuToggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [menuOpen]);

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = profile.resumePDF;
    link.setAttribute("download", "Aditya Kumar Sahu.pdf");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`navbar-shell${isScrolled ? " is-scrolled" : ""}`}>
      <nav className="navbar" aria-label="Main navigation">
        <a className="brand-mark" href="#home" onClick={closeMenu} aria-label="Aditya portfolio home">
          <span>AS</span>
          <strong>Aditya</strong>
        </a>

        <div id="main-navigation-links" className={`nav-links ${menuOpen ? "is-open" : ""}`}>
          {navItems.map((item, index) => (
            <a key={item.href} href={item.href} onClick={closeMenu} style={{ "--link-index": index }}>
              {item.label}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <button className="icon-button" type="button" onClick={onThemeToggle} aria-label="Toggle day night theme">
            {theme === "dark" ? <FiSun /> : <FiMoon />}
          </button>
          <button className="resume-button" type="button" onClick={handleDownload}>
            <FiDownload />
            Resume
          </button>
          <button ref={menuToggleRef} className="icon-button menu-toggle" type="button" onClick={() => setMenuOpen((value) => !value)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="main-navigation-links">
            <span className="menu-toggle-lines" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
