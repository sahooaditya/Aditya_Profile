import React from "react";
import SectionHeading from "../../common/SectionHeading/SectionHeading";
import { skills } from "../../../data/portfolioData";
import "./Skills.css";

const Skills = () => {
  const directions = ["left", "bottom", "right", "top"];

  return (
    <section className="skills-section motion-section section-frame" id="skills">
      <SectionHeading
        eyebrow="Skills"
        title="The tools behind thoughtful interfaces."
        text="From reusable React components to secure API flows, this is the toolkit I bring to a product team."
      />
      <div className="skill-grid">
        {skills.map((skill, index) => (
          <article className={`skill-card${index === 0 ? " skill-card-featured" : ""}`} key={skill.title} data-animate={directions[index % directions.length]} data-delay={(index % 3) * 0.06}>
            <div className="skill-top">
              <span className="skill-icon"><img src={skill.icon} alt="" loading="lazy" /></span>
              <span className="skill-category">{index === 0 ? "Primary focus" : `Expertise / ${String(index + 1).padStart(2, "0")}`}</span>
            </div>
            <div className="skill-details">
              <h3>{skill.title}</h3>
              <p>{skill.description}</p>
            </div>
            <div className="skill-toolkit">
              <span className="skill-toolkit-label">Technologies & tools</span>
              <div className="tag-cloud">
                {skill.stack.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
            <div className="skill-proficiency">
              <div className="skill-proficiency-label"><span>Proficiency</span><strong>{skill.level}%</strong></div>
              <div className="progress-track" role="meter" aria-label={`${skill.title} proficiency`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={skill.level}>
                <span style={{ width: `${skill.level}%` }} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Skills;
