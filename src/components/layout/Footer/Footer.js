import React from "react";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { profile } from "../../../data/portfolioData";
import "./Footer.css";

const Footer = () => (
  <footer className="site-footer">
    <div className="footer-intro"><a className="footer-name" href="#home">Aditya Kumar Sahu</a><p>Thoughtful interfaces. Readable code. A little better every day.</p></div>
    <nav className="footer-socials" aria-label="Social links"><a href={`mailto:${profile.email}`} aria-label="Email Aditya"><FiMail /></a><a href={profile.github} target="_blank" rel="noreferrer" aria-label="Aditya on GitHub"><FiGithub /></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="Aditya on LinkedIn"><FiLinkedin /></a></nav>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} {profile.name}</span><a href="#home">Back to top</a></div>
  </footer>
);
export default Footer;
