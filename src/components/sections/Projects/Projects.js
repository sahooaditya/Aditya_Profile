import React from "react";
import { FiCheck, FiMessageSquare } from "react-icons/fi";
import SectionHeading from "../../common/SectionHeading/SectionHeading";
import { freelanceProjects, projects } from "../../../data/portfolioData";
import "./Projects.css";

const workflow = [
  { title: "Understand the problem", text: "We talk through your users, the goal, and what a useful first version looks like." },
  { title: "Build with feedback", text: "I turn the design into responsive components and share progress so we can refine the details." },
  { title: "Check the details", text: "We review mobile layouts, forms, loading states, and performance before handoff." },
];

const Projects = () => (
  <section className="projects-section motion-section section-frame" id="projects">
    <SectionHeading eyebrow="Projects" title="Work that solves everyday problems." text="A look at two products I contributed to, the workflows involved, and the technology behind them." />
    <div className="project-grid">
      {projects.map((project) => (
        <article className="project-card" key={project.title} data-animate="bottom">
          <div className="project-visual"><img src={project.image} alt="" loading="lazy" /><span>Representative illustration</span></div>
          <div className="project-content">
            <small>{project.type}</small>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <ul className="project-contributions">{project.contributions.map((point) => <li key={point}><FiCheck aria-hidden="true" /><span>{point}</span></li>)}</ul>
            <div className="tag-cloud">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
          </div>
        </article>
      ))}
    </div>
    <div className="freelance-showcase" id="services">
      <div className="freelance-heading"><span>Freelance Services</span><h3 data-animate="left">Have an idea? Let's make it useful.</h3><p>Whether you need a new interface or a better version of an existing one, here is where I can help.</p></div>
      <div className="freelance-grid">
        {freelanceProjects.map((service) => (
          <article className="freelance-card" key={service.title} data-animate="bottom">
            <small>{service.category}</small><h4>{service.title}</h4><p>{service.description}</p><strong>{service.outcome}</strong>
            <div className="tag-cloud">{service.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
            <a className="service-link" href="#contact"><FiMessageSquare aria-hidden="true" />Discuss your project</a>
          </article>
        ))}
      </div>
      <div className="work-process"><div><span className="process-eyebrow">How I work</span><h3>A clear process, with you involved.</h3></div><div className="process-grid">{workflow.map((step) => <article key={step.title}><h4>{step.title}</h4><p>{step.text}</p></article>)}</div></div>
    </div>
  </section>
);

export default Projects;
