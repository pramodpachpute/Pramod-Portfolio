
import { useState } from "react";
import emailjs from "@emailjs/browser";
import "./Contact.css";

// EmailJS configuration
const EMAILJS_SERVICE_ID = "service_4ig34rl";
const EMAILJS_TEMPLATE_ID = "template_50pipxi";
const EMAILJS_PUBLIC_KEY = "QrHKO7kP-RFHc_HOT";

// Contact details
const contactDetails = {
  email: "pramodpachpute05@gmail.com",
  phone: "9765959805",
  location: "Thergaon, Pune - 411033",
  github: "https://github.com/pramodpachpute",
  linkedin: "https://www.linkedin.com/in/pramod-pachpute/",
};

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function validateForm(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = "Please enter your name.";
  } else if (values.name.trim().length < 2) {
    errors.name = "Name must contain at least 2 characters.";
  } else if (values.name.trim().length > 100) {
    errors.name = "Name must be under 100 characters.";
  }

  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())
  ) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.subject.trim()) {
    errors.subject = "Please enter a subject.";
  } else if (values.subject.trim().length < 3) {
    errors.subject = "Subject must contain at least 3 characters.";
  } else if (values.subject.trim().length > 150) {
    errors.subject = "Subject must be under 150 characters.";
  }

  if (!values.message.trim()) {
    errors.message = "Please enter your message.";
  } else if (values.message.trim().length < 10) {
    errors.message = "Message must contain at least 10 characters.";
  } else if (values.message.trim().length > 3000) {
    errors.message = "Message must be under 3000 characters.";
  }

  return errors;
}

function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState("");

  const fields = [
    {
      name: "name",
      label: "Your Name",
      type: "text",
      placeholder: "Enter your full name",
      autoComplete: "name",
      maxLength: 100,
    },
    {
      name: "email",
      label: "Email Address",
      type: "email",
      placeholder: "you@example.com",
      autoComplete: "email",
      maxLength: 254,
    },
    {
      name: "subject",
      label: "Subject",
      type: "text",
      placeholder: "What's this about?",
      autoComplete: "off",
      maxLength: 150,
    },
  ];

  const handleChange = (event) => {
    const { name, value } = event.target;

    const updated = { ...formData, [name]: value };

    setFormData(updated);
    setSubmitStatus("");

    if (touched[name]) {
      setErrors(validateForm(updated));
    }
  };

  const handleBlur = (event) => {
    const { name } = event.target;

    setTouched((previous) => ({
      ...previous,
      [name]: true,
    }));

    setErrors(validateForm(formData));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationErrors = validateForm(formData);

    setErrors(validationErrors);

    setTouched({
      name: true,
      email: true,
      subject: true,
      message: true,
    });

    if (Object.keys(validationErrors).length > 0) {
      setSubmitStatus("validation");
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus("");

    try {
      const templateParams = {
        from_name: formData.name.trim(),
        reply_to: formData.email.trim(),
        subject: formData.subject.trim(),
        message: formData.message.trim(),
      };

      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        EMAILJS_PUBLIC_KEY
      );

      setSubmitStatus("success");
      setFormData(initialForm);
      setErrors({});
      setTouched({});
    } catch (error) {
      console.error("EmailJS contact form error:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contact-page">

      {/* HERO */}
      <section className="contact-hero">
        <div className="container">
          <span className="contact-eyebrow">
            GET IN TOUCH
          </span>

          <h1>
            Let's Start a <span>Conversation.</span>
          </h1>

          <p>
            Have a job opportunity, project idea,
            or want to discuss technology?
            I'd love to connect with you.
          </p>
        </div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="contact-main-section">
        <div className="container contact-layout">

          {/* LEFT SIDE */}
          <div className="contact-info">
            <span className="contact-section-tag">
              LET'S CONNECT
            </span>

            <h2>
              Say hello, <span>anytime.</span>
            </h2>

            <p className="contact-info-description">
              I'm Pramod Ajinath Pachpute, an MCA student
              and Java Developer aspirant. I'm seeking
              an entry-level Systems Engineer opportunity
              to contribute to software development and
              system operations.
            </p>

            <div className="contact-info-cards">

              <div className="contact-info-card">
                <div className="contact-info-icon" aria-hidden="true">
                  ✉
                </div>
                <div>
                  <h3>Email Me</h3>
                  <a href={`mailto:${contactDetails.email}`}>
                    {contactDetails.email}
                  </a>
                </div>
              </div>

              <div className="contact-info-card">
                <div className="contact-info-icon" aria-hidden="true">
                  ☎
                </div>
                <div>
                  <h3>Call Me</h3>
                  <a href={`tel:${contactDetails.phone}`}>
                    {contactDetails.phone}
                  </a>
                </div>
              </div>

              <div className="contact-info-card">
                <div className="contact-info-icon" aria-hidden="true">
                  ◉
                </div>
                <div>
                  <h3>Location</h3>
                  <p>{contactDetails.location}</p>
                </div>
              </div>

              <div className="contact-info-card">
                <div className="contact-info-icon" aria-hidden="true">
                  ♡
                </div>
                <div>
                  <h3>Career Opportunities</h3>
                  <p>Open to entry-level IT opportunities</p>
                </div>
              </div>

            </div>

            {/* SOCIAL LINKS */}
            <div className="contact-social">
              <h3>Find me online</h3>

              <div className="contact-social-links">

                {contactDetails.github && (
                  <a
                    href={contactDetails.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub ↗
                  </a>
                )}

                {contactDetails.linkedin && (
                  <a
                    href={contactDetails.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn ↗
                  </a>
                )}

              </div>
            </div>

          </div>

          {/* RIGHT SIDE - FORM */}
          <div className="contact-form-card">

            <div className="contact-form-heading">
              <div className="contact-form-icon" aria-hidden="true">
                ✦
              </div>

              <h2>Send Me a Message</h2>

              <p>
                Have an opportunity or project in mind?
                Fill out the form below to get in touch.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <div className="contact-form-fields">

                {fields.map((field) => (
                  <div className="contact-field" key={field.name}>
                    <label htmlFor={`contact-${field.name}`}>
                      {field.label} <span>*</span>
                    </label>

                    <input
                      id={`contact-${field.name}`}
                      type={field.type}
                      name={field.name}
                      value={formData[field.name]}
                      placeholder={field.placeholder}
                      autoComplete={field.autoComplete}
                      maxLength={field.maxLength}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors[field.name])}
                      aria-describedby={
                        errors[field.name]
                          ? `contact-${field.name}-error`
                          : undefined
                      }
                    />

                    {touched[field.name] && errors[field.name] && (
                      <span
                        id={`contact-${field.name}-error`}
                        className="contact-error"
                      >
                        {errors[field.name]}
                      </span>
                    )}
                  </div>
                ))}

                {/* MESSAGE */}
                <div className="contact-field">
                  <label htmlFor="contact-message">
                    Your Message <span>*</span>
                  </label>

                  <textarea
                    id="contact-message"
                    name="message"
                    rows="6"
                    maxLength={3000}
                    placeholder="Tell me about your opportunity or project..."
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message
                        ? "contact-message-error"
                        : undefined
                    }
                  />

                  <div className="contact-field-footer">
                    {touched.message && errors.message ? (
                      <span
                        id="contact-message-error"
                        className="contact-error"
                      >
                        {errors.message}
                      </span>
                    ) : (
                      <span></span>
                    )}

                    <span className="contact-character-count">
                      {formData.message.length}/3000
                    </span>
                  </div>
                </div>

              </div>

              <button
                type="submit"
                className="contact-submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting
                  ? "Sending Message..."
                  : "Send Message ↗"}
              </button>

              <div className="contact-form-status" aria-live="polite">

                {submitStatus === "validation" && (
                  <p className="contact-status-error">
                    Please correct the highlighted fields.
                  </p>
                )}

                {submitStatus === "success" && (
                  <p className="contact-status-success">
                    Your message has been sent successfully!
                    Thank you for contacting me.
                  </p>
                )}

                {submitStatus === "error" && (
                  <p className="contact-status-error">
                    Unable to send your message.
                    Please check your connection and try again.
                  </p>
                )}

              </div>
            </form>

            <p className="contact-privacy-note">
              Your information will only be used to
              respond to your inquiry.
            </p>

          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="contact-bottom-section">
        <div className="container">
          <div className="contact-bottom-card">

            <span className="contact-section-tag">
              A LITTLE REMINDER
            </span>

            <h2>
              Great things start with <span>hello.</span>
            </h2>

            <p>
              Every opportunity starts with a conversation.
              Let's connect, collaborate and create
              something meaningful together.
            </p>

            <span className="contact-bottom-decoration" aria-hidden="true">
              ✳
            </span>

          </div>
        </div>
      </section>

    </div>
  );
}

export default Contact;
