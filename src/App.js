import React, { useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./App.css";
import Loader from "./components/common/Loader/Loader";
import MouseFollower from "./components/common/MouseFollower/MouseFollower";
import SectionNavigation from "./components/common/SectionNavigation/SectionNavigation";
import Navbar from "./components/layout/Navbar/Navbar";
import Hero from "./components/sections/Hero/Hero";
import About from "./components/sections/About/About";
import Skills from "./components/sections/Skills/Skills";
import Explore from "./components/sections/Explore/Explore";
import Experience from "./components/sections/Experience/Experience";
import Projects from "./components/sections/Projects/Projects";
import Gallery from "./components/sections/Gallery/Gallery";
import Contact from "./components/sections/Contact/Contact";
import Footer from "./components/layout/Footer/Footer";

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  const [theme, setTheme] = useState(() => localStorage.getItem("portfolio-theme") || "dark");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1300);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isLoading || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return undefined;

    const ctx = gsap.context(() => {
      const animationDirections = {
        top: { x: 0, y: -80 },
        left: { x: -95, y: 0 },
        right: { x: 95, y: 0 },
        bottom: { x: 0, y: 80 },
      };

      gsap.utils.toArray("[data-animate]").forEach((element) => {
        const direction = element.dataset.animate || "bottom";
        const fromPosition = animationDirections[direction] || animationDirections.bottom;

        gsap.fromTo(
          element,
          {
            ...fromPosition,
            opacity: 0,
            filter: "blur(10px)",
          },
          {
            x: 0,
            y: 0,
            opacity: 1,
            filter: "blur(0px)",
            duration: Number(element.dataset.duration) || 0.9,
            delay: Number(element.dataset.delay) || 0,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              end: "bottom 12%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });

      gsap.to(".grid-layer", {
        yPercent: 12,
        ease: "none",
        scrollTrigger: {
          trigger: ".app-shell",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(".hero-portrait-card", {
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    });

    return () => ctx.revert();
  }, [isLoading]);

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"));
  };

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SectionNavigation />
      <MouseFollower />
      <div className="background-media" aria-hidden="true" />
      <div className="grid-layer" aria-hidden="true" />
      <div className="line-art" aria-hidden="true" />
      <Navbar theme={theme} onThemeToggle={toggleTheme} />
      <main className="site-main" id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Skills />
        <Explore />
        <Experience />
        <Projects />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
