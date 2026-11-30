import React from "react";
import { FiDatabase, FiGitBranch, FiMonitor, FiServer } from "react-icons/fi";
import SectionHeading from "../../common/SectionHeading/SectionHeading";
import { exploreTech } from "../../../data/portfolioData";
import "./Explore.css";

const icons = [<FiMonitor />, <FiServer />, <FiDatabase />, <FiGitBranch />];
const areas = ["Interface & experience", "Services & integration", "Data & infrastructure", "Build & delivery"];

const Explore = () => {
  const directions = ["left", "top", "bottom", "right"];

  return (
    <section className="explore-section motion-section section-frame" id="explore">
      <SectionHeading
        eyebrow="Explore"
        title="Strong frontend foundations. Room to keep growing."
        text="React and Next.js are my everyday tools. Backend services and cloud workflows are where I am building my next set of skills."
      />
      <div className="explore-grid">
        {exploreTech.map((group, index) => (
          <article className="explore-card" key={group.title} data-animate={directions[index % directions.length]} data-delay={index * 0.07}>
            <div className="explore-card-header">
              <div className="explore-icon" aria-hidden="true">{icons[index]}</div>
              <span className="explore-area">{areas[index]}</span>
              <span className="explore-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            </div>
            <h3>{group.title}</h3>
            <p>{group.text}</p>
            <ul className="explore-list" aria-label={`${group.title} technologies`}>
              {group.items.map((item) => (
                <li key={item}><span className="explore-tech-dot" aria-hidden="true" />{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Explore;
