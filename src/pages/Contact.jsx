import React from "react";
import Navbar from "../components/Navbar";
import "../css/Contact.css";

function Contact() {
  return (
    <>
      <Navbar />

      <section className="contact-page">
        <div className="contact-header">
          <h2>Contact Us</h2>
          <p>We’d love to hear from you. Get in touch with us.</p>
        </div>

        <div className="contact-container">
          {/* Contact Form */}
          <div className="contact-form">
            <input type="text" placeholder="Your Name" />
            <input type="email" placeholder="Your Email" />
            <input type="text" placeholder="Subject" />
            <textarea placeholder="Your Message"></textarea>

            <button>Send Message</button>
          </div>

          {/* Contact Info */}
          <div className="contact-info">
            <h3>Get In Touch</h3>

            <p>📍 Rajkot, Gujarat, India</p>
            <p>📞 +91 98765 43210</p>
            <p>✉️ support@mobiworld.com</p>
            <p>🕒 Mon - Sat: 10 AM - 8 PM</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;