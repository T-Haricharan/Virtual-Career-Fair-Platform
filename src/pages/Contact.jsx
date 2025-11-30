// src/pages/Contact.jsx
import "./Contact.css";

export default function Contact() {
  return (
    <div className="contact-container">
      <h1 className="contact-title">Contact Us</h1>
      <p className="contact-subtitle">
        We'd love to hear from you. Send us a message and we'll respond as soon as possible.
      </p>

      <div className="contact-grid">

        {/* LEFT - CONTACT FORM */}
        <div className="contact-form-card">
          <h2>Send us a message</h2>
          <p>Fill out the form below and we'll get back to you shortly.</p>

          <form className="contact-form">

            <label>Name</label>
            <input type="text" placeholder="Your full name" />

            <label>Email</label>
            <input type="email" placeholder="your.email@example.com" />

            <label>Subject</label>
            <input type="text" placeholder="What is this regarding?" />

            <label>Message</label>
            <textarea placeholder="Tell us how we can help you..."></textarea>

            <button className="contact-btn">Send Message</button>
          </form>
        </div>

        {/* RIGHT SIDE INFO */}
        <div className="contact-info-card">
          <h2>Get in Touch</h2>

          <p><strong>Email</strong></p>
          <p>support@virtualcareerfair.com</p>

          <p><strong>Phone</strong></p>
          <p>+1 (555) 123-4567</p>

          <p><strong>Address</strong></p>
          <p>
            123 Innovation Drive<br />
            Tech City, TC 12345<br />
            United States
          </p>
        </div>

      </div>

      {/* OFFICE HOURS */}
      <div className="office-hours-card">
        <h2>Office Hours</h2>
        <p>Monday – Friday: 9:00 AM – 6:00 PM EST</p>
      </div>

    </div>
  );
}
