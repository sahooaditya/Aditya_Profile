import React, { useEffect, useState } from "react";
import { navItems } from "../../../data/portfolioData";
import "./SectionNavigation.css";

const SectionNavigation = () => {
  const [activeSection, setActiveSection] = useState("#home");

  useEffect(() => {
    let frame;
    const updateSection = () => {
      let current = navItems[0].href;
      for (const item of navItems) {
        const section = document.getElementById(item.href.slice(1));
        if (section && section.getBoundingClientRect().top <= Math.max(110, window.innerHeight * 0.3)) {
          current = item.href;
        }
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
        current = navItems[navItems.length - 1].href;
      }
      setActiveSection(current);
    };
    const scheduleUpdate = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateSection);
    };
    updateSection();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  return (
    <nav className="section-navigation" aria-label="Section shortcuts">
      {navItems.map((item) => (
        <a
          key={item.href}
          href={item.href}
          aria-label={`Go to ${item.label}`}
          aria-current={activeSection === item.href ? "location" : undefined}
        >
          <span className="section-navigation-label">{item.label}</span>
          <span className="section-navigation-tab" aria-hidden="true" />
        </a>
      ))}
    </nav>
  );
};

export default SectionNavigation;
