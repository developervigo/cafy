import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <h2><span>&#9749;</span> Cafy</h2>
            <p>
              Where every cup tells a story. Experience the finest artisan coffee
              in a space designed to inspire.
            </p>
            <div className="footer-social">
              <a href="#!" aria-label="Instagram">&#9737;</a>
              <a href="#!" aria-label="Facebook">f</a>
              <a href="#!" aria-label="Twitter">&#120143;</a>
              <a href="#!" aria-label="YouTube">&#9654;</a>
            </div>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#menu">Our Menu</a>
            <a href="#gallery">Gallery</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-links">
            <h4>Opening Hours</h4>
            <div className="footer-hours">
              <p><span>Monday - Friday</span><span>7:00 AM - 10:00 PM</span></p>
              <p><span>Saturday</span><span>8:00 AM - 11:00 PM</span></p>
              <p><span>Sunday</span><span>8:00 AM - 11:00 PM</span></p>
            </div>
          </div>

          <div className="footer-links">
            <h4>Newsletter</h4>
            <p className="newsletter-text">Subscribe to get updates on special offers and events.</p>
            <div className="newsletter-form">
              <input type="email" placeholder="Your email" />
              <button>&#10132;</button>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 Cafy. All rights reserved. Made with &#10084; and lots of coffee.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
