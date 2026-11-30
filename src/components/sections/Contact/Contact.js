import React, { useState } from "react";
import { FiMapPin, FiSend } from "react-icons/fi";
import SectionHeading from "../../common/SectionHeading/SectionHeading";
import { contactCards, profile } from "../../../data/portfolioData";
import { db } from "../../../firebase";
import "./Contact.css";

const initialForm = {
  firstName: "",
  lastName: "",
  email: "",
  message: "",
};

const Contact = () => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.firstName.trim()) nextErrors.firstName = "First name required";
    if (!form.lastName.trim()) nextErrors.lastName = "Last name required";
    if (!form.email.trim()) {
      nextErrors.email = "Email required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      nextErrors.email = "Enter valid email";
    }
    if (!form.message.trim()) nextErrors.message = "Message required";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ type: "", message: "" });
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await db.collection("contact_details").add({
        First_name: form.firstName,
        Last_name: form.lastName,
        Email: form.email,
        Message: form.message,
        createdAt: new Date().toISOString(),
      });
      setForm(initialForm);
      setStatus({ type: "success", message: "Message sent successfully. I will reply soon." });
    } catch (error) {
      setStatus({ type: "error", message: "Message could not be sent. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="contact-section motion-section section-frame" id="contact">
      <SectionHeading
        eyebrow="Contact"
        title="Let's build something people enjoy using."
        text="Tell me what you are working on, where you need help, or what your team is looking for."
      />
      <div className="contact-grid">
        <div className="contact-panel" data-animate="left">
          <span className="contact-kicker">Start a conversation</span>
          <h3>A good project starts with a hello.</h3>
          <p>Looking for a frontend developer, a dashboard refresh, or help turning a design into a working product? Share a little context and we can take it from there.</p>
          <div className="contact-location"><FiMapPin aria-hidden="true" />{profile.location}</div>
          {contactCards.map((card) => (
            <a className="contact-card" key={card.label} href={card.href} target={card.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
              <img src={card.icon} alt="" />
              <span>
                <small>{card.label}</small>
                <strong>{card.value}</strong>
              </span>
            </a>
          ))}
        </div>

        <form className="contact-form" onSubmit={handleSubmit} noValidate data-animate="right">
          <div className="form-row">
            <label>
              <span id="firstName-label">First Name</span>
              <input name="firstName" aria-labelledby="firstName-label" type="text" autoComplete="given-name" required aria-invalid={Boolean(errors.firstName)} aria-describedby={errors.firstName ? "firstName-error" : undefined} value={form.firstName} onChange={updateField} placeholder="Your first name" />
              {errors.firstName ? <small id="firstName-error" role="alert">{errors.firstName}</small> : null}
            </label>
            <label>
              <span id="lastName-label">Last Name</span>
              <input name="lastName" aria-labelledby="lastName-label" type="text" autoComplete="family-name" required aria-invalid={Boolean(errors.lastName)} aria-describedby={errors.lastName ? "lastName-error" : undefined} value={form.lastName} onChange={updateField} placeholder="Your last name" />
              {errors.lastName ? <small id="lastName-error" role="alert">{errors.lastName}</small> : null}
            </label>
          </div>
          <label>
            <span id="email-label">Email</span>
            <input name="email" aria-labelledby="email-label" type="email" autoComplete="email" required aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} value={form.email} onChange={updateField} placeholder="you@example.com" />
            {errors.email ? <small id="email-error" role="alert">{errors.email}</small> : null}
          </label>
          <label>
            <span id="message-label">Message</span>
            <textarea name="message" aria-labelledby="message-label" required aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "message-error" : undefined} value={form.message} onChange={updateField} placeholder="Tell me about the opportunity..." rows="5" />
            {errors.message ? <small id="message-error" role="alert">{errors.message}</small> : null}
          </label>
          <button type="submit" disabled={isSubmitting} aria-busy={isSubmitting}>
            {isSubmitting ? <i className="button-loader" /> : <FiSend />}
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>
          <p className="contact-note">Prefer email? Write to <a href={`mailto:${profile.email}`}>{profile.email}</a>.</p>
          {status.message ? <p role={status.type === "error" ? "alert" : "status"} className={`form-status ${status.type}`}>{status.message}</p> : null}
        </form>
      </div>
    </section>
  );
};

export default Contact;
