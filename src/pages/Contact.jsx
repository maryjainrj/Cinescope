// src/pages/Contact.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import "../styles/Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    // Message validation
    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    return newErrors;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = validateForm();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Form is valid - simulate submission
    console.log("Form submitted:", formData);
    setSubmitted(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({ name: "", email: "", message: "" });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <motion.div
      className="contact-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.h1
        className="page-title"
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <i className="fas fa-envelope me-3 title-icon" aria-hidden="true"></i>
        Contact Us
      </motion.h1>

      <div className="row justify-content-center">
        <div className="col-md-8">
          {/* Contact Info Card */}
          <motion.div
            className="card-dark info-card mb-4"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ scale: 1.01 }}
          >
            <h3 className="card-heading">
              <i className="fas fa-info-circle icon-accent" aria-hidden="true"></i>
              Get in Touch
            </h3>

            <p className="card-subtext">
              Have questions, suggestions, or feedback? We'd love to hear from you!
              Fill out the form below and we'll get back to you as soon as possible.
            </p>

            <div className="contact-info">
              <p className="contact-line">
                <i className="fas fa-envelope info-icon" aria-hidden="true"></i>
                <strong>Email:</strong>&nbsp; contact@cinescope.com
              </p>

              <p className="contact-line">
                <i className="fas fa-clock info-icon" aria-hidden="true"></i>
                <strong>Hours:</strong>&nbsp; Monday - Friday, 9:00 AM - 5:00 PM
              </p>
            </div>
          </motion.div>

          {/* Contact Form Card */}
          <motion.div
            className="card-dark form-card"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="card-heading">
              <i className="fas fa-paper-plane icon-accent" aria-hidden="true"></i>
              Send us a Message
            </h3>

            {submitted ? (
              <motion.div
                className="alert success-alert"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                role="status"
                aria-live="polite"
              >
                <h4 className="alert-title">
                  <i className="fas fa-check-circle" aria-hidden="true"></i>
                  &nbsp;Thank you!
                </h4>
                <p className="alert-text">Your message has been sent successfully. We'll get back to you soon!</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="contact-form">
                {/* Name Field */}
                <motion.div
                  className="mb-3 form-group"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.4 }}
                >
                  <label htmlFor="name" className="form-label">
                    Name <span className="text-danger">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    className={`form-control contact-input ${errors.name ? "is-invalid" : ""}`}
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    aria-required="true"
                    aria-invalid={errors.name ? "true" : "false"}
                    aria-describedby={errors.name ? "name-error" : undefined}
                  />
                  {errors.name && (
                    <div id="name-error" className="invalid-feedback" role="alert">
                      <i className="fas fa-exclamation-circle" aria-hidden="true"></i>&nbsp;{errors.name}
                    </div>
                  )}
                </motion.div>

                {/* Email Field */}
                <motion.div
                  className="mb-3 form-group"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.4 }}
                >
                  <label htmlFor="email" className="form-label">
                    Email <span className="text-danger">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className={`form-control contact-input ${errors.email ? "is-invalid" : ""}`}
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    aria-required="true"
                    aria-invalid={errors.email ? "true" : "false"}
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />
                  {errors.email && (
                    <div id="email-error" className="invalid-feedback" role="alert">
                      <i className="fas fa-exclamation-circle" aria-hidden="true"></i>&nbsp;{errors.email}
                    </div>
                  )}
                </motion.div>

                {/* Message Field */}
                <motion.div
                  className="mb-4 form-group"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7, duration: 0.4 }}
                >
                  <label htmlFor="message" className="form-label">
                    Message <span className="text-danger">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    className={`form-control contact-input ${errors.message ? "is-invalid" : ""}`}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Enter your message"
                    aria-required="true"
                    aria-invalid={errors.message ? "true" : "false"}
                    aria-describedby={errors.message ? "message-error" : undefined}
                  />
                  {errors.message && (
                    <div id="message-error" className="invalid-feedback" role="alert">
                      <i className="fas fa-exclamation-circle" aria-hidden="true"></i>&nbsp;{errors.message}
                    </div>
                  )}
                </motion.div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  className="btn-submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <i className="fas fa-paper-plane" aria-hidden="true"></i>&nbsp;Send Message
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export default Contact;
