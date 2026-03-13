import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact section-padding">
      <div className="contact-container">
        <div className="contact-info">
          <div className="section-title" style={{ textAlign: 'left' }}>
            <span>Get In Touch</span>
            <h2>Visit Us Today</h2>
          </div>
          <p className="contact-desc">
            We'd love to welcome you to our cafe. Drop by for a cup or reach out
            to us for reservations and inquiries.
          </p>

          <div className="contact-details">
            <div className="contact-item">
              <div className="contact-icon">&#128205;</div>
              <div>
                <h4>Location</h4>
                <p>42, MG Road, Connaught Place<br />New Delhi, 110001</p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">&#128222;</div>
              <div>
                <h4>Phone</h4>
                <p>+91 98765 43210</p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">&#128231;</div>
              <div>
                <h4>Email</h4>
                <p>hello@cafy.in</p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">&#128336;</div>
              <div>
                <h4>Hours</h4>
                <p>Mon - Fri: 7:00 AM - 10:00 PM<br />Sat - Sun: 8:00 AM - 11:00 PM</p>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-form-wrapper">
          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <h3>Reserve a Table</h3>
            <div className="form-row">
              <div className="form-group">
                <input type="text" placeholder="Your Name" />
              </div>
              <div className="form-group">
                <input type="email" placeholder="Email Address" />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <input type="tel" placeholder="Phone Number" />
              </div>
              <div className="form-group">
                <input type="number" placeholder="No. of Guests" min="1" max="20" />
              </div>
            </div>
            <div className="form-group">
              <input type="date" />
            </div>
            <div className="form-group">
              <textarea rows="4" placeholder="Special Requests..."></textarea>
            </div>
            <button type="submit" className="form-btn">Reserve Now</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
