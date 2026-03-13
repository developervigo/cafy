import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about section-padding">
      <div className="about-container">
        <div className="about-images">
          <div className="about-img-main">
            <img
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80"
              alt="Barista making coffee"
            />
          </div>
          <div className="about-img-secondary">
            <img
              src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&q=80"
              alt="Coffee and pastry"
            />
          </div>
          <div className="about-experience">
            <h3>10+</h3>
            <p>Years of Experience</p>
          </div>
        </div>
        <div className="about-content">
          <div className="section-title" style={{ textAlign: 'left' }}>
            <span>Our Story</span>
            <h2>Crafting Perfect Coffee Since 2014</h2>
          </div>
          <p className="about-text">
            At Cafy, we believe that every cup of coffee is a journey. From the lush
            highlands where our beans are sourced to the careful roasting process in
            our in-house roastery, every step is a labor of love.
          </p>
          <p className="about-text">
            Our master baristas bring years of expertise and passion to every brew,
            ensuring that each sip delivers an experience that transcends the ordinary.
          </p>
          <div className="about-features">
            <div className="feature">
              <div className="feature-icon">
                <img src="https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?w=100&q=80" alt="Organic beans" />
              </div>
              <div>
                <h4>Organic Beans</h4>
                <p>100% ethically sourced from premium farms</p>
              </div>
            </div>
            <div className="feature">
              <div className="feature-icon">
                <img src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=100&q=80" alt="Fresh roasted" />
              </div>
              <div>
                <h4>Fresh Roasted</h4>
                <p>Roasted in-house for maximum freshness</p>
              </div>
            </div>
            <div className="feature">
              <div className="feature-icon">
                <img src="https://images.unsplash.com/photo-1507133750040-4a8f57021571?w=100&q=80" alt="Expert baristas" />
              </div>
              <div>
                <h4>Expert Baristas</h4>
                <p>Trained professionals crafting your cup</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
