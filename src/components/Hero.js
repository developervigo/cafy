import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-bg">
        <img
          src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1920&q=80"
          alt="Coffee beans background"
        />
      </div>
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <span className="hero-tag">Welcome to Cafy</span>
        <h1>
          Where Every Cup <br />
          Tells a <span className="highlight">Story</span>
        </h1>
        <p>
          Experience the perfect blend of artisan coffee, warm ambiance,
          and unforgettable moments. Your daily escape starts here.
        </p>
        <div className="hero-btns">
          <a href="#menu" className="btn-primary">Explore Menu</a>
          <a href="#about" className="btn-secondary">Our Story</a>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <h3>15+</h3>
            <p>Coffee Varieties</p>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <h3>8K+</h3>
            <p>Happy Customers</p>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <h3>4.9</h3>
            <p>Star Rating</p>
          </div>
        </div>
      </div>
      <div className="scroll-indicator">
        <div className="mouse">
          <div className="wheel"></div>
        </div>
        <span>Scroll Down</span>
      </div>
    </section>
  );
};

export default Hero;
