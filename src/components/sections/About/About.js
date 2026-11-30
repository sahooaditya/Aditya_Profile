import React from "react";
import { FiArrowUpRight, FiCode, FiLayers, FiUsers } from "react-icons/fi";
import SectionHeading from "../../common/SectionHeading/SectionHeading";
import { profile } from "../../../data/portfolioData";
import "./About.css";

const About = () => {
  const cards = [
    { icon: <FiUsers />, title: "Think about the person using it", text: "A clear form, a helpful error message, a layout that works on a small screen. Those details matter to me." },
    { icon: <FiLayers />, title: "Leave the code easier to work with", text: "I build reusable components and keep the logic readable, so the next feature is easier for the whole team." },
    { icon: <FiCode />, title: "Stay curious and work together", text: "I enjoy sharing ideas, reviewing code, and learning from teammates. Lately, I have been exploring AI integrations and backend development." },
  ];

  return (
    <section className="about-section motion-section section-frame" id="about">
      <SectionHeading
        eyebrow="About"
        title="A little about the person behind the interface."
        text="I enjoy the point where a good idea becomes something people can actually use."
      />
      <div className="about-layout">
        <article className="about-story" data-animate="left">
          <div className="about-intro">
            <img src={profile.heroImage} alt="Aditya Kumar Sahu" loading="lazy" width="64" height="64" />
            <div>
              <span className="about-kicker">Nice to meet you</span>
              <h3>I'm Aditya.</h3>
            </div>
          </div>
          <h4>I like making complicated things feel simple.</h4>
          <p>I'm a frontend developer with 4+ years of experience working with React.js, Next.js, and TypeScript. My work has taken me from e-commerce interfaces and payment flows to dashboards and impact submission platforms.</p>
          <p>What I enjoy most is figuring out how all the pieces fit together: the design, the data, and the small interactions that make a page feel right. I care about building something that is useful today and easy for the team to improve tomorrow.</p>
          <div className="about-facts">
            <div><strong>4+ years</strong><span>Building web applications</span></div>
            <div><strong>React & Next.js</strong><span>My everyday toolkit</span></div>
          </div>
          <a className="about-work-link" href="#gallery">Explore my work<FiArrowUpRight aria-hidden="true" /></a>
        </article>
        <div className="about-grid">
          {cards.map((card, index) => (
            <article className="about-card" key={card.title} data-animate="right" data-delay={index * 0.08}>
              <span className="about-card-icon" aria-hidden="true">{card.icon}</span>
              <div>
                <span className="about-card-label">{["People first", "Thoughtful code", "Always learning"][index]}</span>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
