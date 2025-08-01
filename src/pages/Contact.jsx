import React, { useState } from 'react';
import '../styles/Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you! We have received your inquiry.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="contact-page">
      <h1 className="contact-title">Contact Us</h1>

  <section className="contact-info-wrapper">
  <div className="contact-info">
    <h2>Campus Location & Contact Info</h2>

    <p>Contact: 📞 +91 88615 53413</p>

    <p>Email: 🌐 
      <a href="https://www.navgurukul.org/" target="_blank" rel="noopener noreferrer">
        www.navgurukul.org
      </a>
    </p>

    <p><strong>Navgurukul Sarjapur Campus:</strong></p>
    <p>
      No. 68/16A of Halanayakana Halli village Varthur,<br />
      East, Taluk, Uttarahalli Hobli, <br />
      Bengaluru, Karnataka 560035
    </p>

    {/* Map */}
    <div className="map-container">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3890.961243014779!2d77.70104007480667!3d12.899645287417917!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae135607a173e7%3A0xe4f6d36a6cc96a7!2sNavGurukul%20Sarjapur!5e0!3m2!1sen!2sin!4v1690807265289!5m2!1sen!2sin"
        width="100%"
        height="250"
        style={{ border: 0, borderRadius: "8px", marginTop: "20px" }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="NavGurukul Map"
      ></iframe>
    </div>
  </div>

  <div className="contact-image">
    <img src="/contactUs.jpg" alt="Contact Us" />
  </div>
</section>



      <section className="contact-form-section">
        <h2>Inquiry Form</h2>
        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            value={formData.name}
            onChange={handleChange}
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            value={formData.email}
            onChange={handleChange}
          />
          <input
            type="text"
            name="subject"
            placeholder="Subject"
            required
            value={formData.subject}
            onChange={handleChange}
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows="6"
            required
            value={formData.message}
            onChange={handleChange}
          ></textarea>
          <button type="submit">Send Message</button>
        </form>
      </section>
    </div>
  );
};

export default Contact;
