import React, { useState } from 'react';
import './Testimonials.css';

const reviews = [
  {
    name: 'Priya Sharma',
    role: 'Food Blogger',
    text: 'Cafy has become my go-to spot for both work and relaxation. The cappuccino here is hands down the best in the city. The ambiance is perfect for creative work!',
    rating: 5,
    initial: 'P',
  },
  {
    name: 'Arjun Mehta',
    role: 'Software Engineer',
    text: 'I love the cold brew here - smooth, bold, and never bitter. The staff is incredibly friendly and the pastries are always fresh. My morning routine is incomplete without Cafy.',
    rating: 5,
    initial: 'A',
  },
  {
    name: 'Sneha Patel',
    role: 'Interior Designer',
    text: 'The aesthetic of this cafe is absolutely stunning. Every detail is thoughtfully designed. Their matcha latte is a must-try, and the avocado toast is perfection!',
    rating: 5,
    initial: 'S',
  },
];

const Testimonials = () => {
  const [active, setActive] = useState(0);

  return (
    <section id="testimonials" className="testimonials section-padding">
      <div className="testimonials-container">
        <div className="section-title">
          <span>Testimonials</span>
          <h2>What Our Guests Say</h2>
          <p>Real stories from real coffee lovers</p>
        </div>

        <div className="testimonial-cards">
          {reviews.map((review, index) => (
            <div
              className={`testimonial-card ${index === active ? 'active' : ''}`}
              key={index}
              onClick={() => setActive(index)}
            >
              <div className="quote-icon">"</div>
              <p className="testimonial-text">{review.text}</p>
              <div className="testimonial-stars">
                {[...Array(review.rating)].map((_, i) => (
                  <span key={i}>&#9733;</span>
                ))}
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">{review.initial}</div>
                <div>
                  <h4>{review.name}</h4>
                  <span>{review.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="testimonial-dots">
          {reviews.map((_, index) => (
            <button
              key={index}
              className={index === active ? 'active' : ''}
              onClick={() => setActive(index)}
            ></button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
