import React from "react";
import { FiArrowUpRight, FiCalendar, FiCheck, FiMapPin } from "react-icons/fi";
import SectionHeading from "../../common/SectionHeading/SectionHeading";
import { experiences } from "../../../data/portfolioData";
import "./Experience.css";

const Experience = () => {
  return (
    <section className="experience-section motion-section section-frame" id="experience">
      <SectionHeading
        eyebrow="Experience"
        title="Real teams. Real product challenges."
        text="Experience building dashboards, customer interfaces, and API-driven workflows, with a focus on making everyday tasks easier."
      />
      <div className="timeline">
        {experiences.map((experience, index) => (
          <article
            className="timeline-card"
            key={`${experience.company}-${experience.period}`}
            data-animate={index % 2 === 0 ? "left" : "right"}
            data-delay={index * 0.08}
          >
            <div className="timeline-dot" aria-hidden="true">{String(index + 1).padStart(2, "0")}</div>
            <div className="experience-meta">
              <span className="experience-date"><FiCalendar aria-hidden="true" />{experience.period}</span>
              <span className="experience-role-label">{index === 0 ? "Latest role" : "Previous role"}<FiArrowUpRight aria-hidden="true" /></span>
            </div>
            <div className="timeline-header">
              <span className="experience-company-mark" aria-hidden="true">{experience.company.replace(/[^a-zA-Z ]/g, "").split(" ").filter(Boolean).slice(0, 2).map((word) => word[0]).join("")}</span>
              <div className="experience-heading">
                <h3>{experience.role}</h3>
                <p>{experience.company}</p>
              </div>
              <small>
                <FiMapPin aria-hidden="true" />
                {experience.location}
              </small>
            </div>
            <span className="experience-contributions">Key contributions</span>
            <ul className="experience-points">
              {experience.points.map((point) => (
                <li key={point}><FiCheck aria-hidden="true" /><span>{point}</span></li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Experience;
