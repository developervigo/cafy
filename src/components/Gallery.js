import React from 'react';
import './Gallery.css';

const galleryItems = [
  {
    img: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&q=80',
    title: 'Latte Art',
    subtitle: 'Handcrafted designs',
  },
  {
    img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&q=80',
    title: 'Sweet Treats',
    subtitle: 'Fresh daily',
  },
  {
    img: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&q=80',
    title: 'Cozy Vibes',
    subtitle: 'Warm ambiance',
  },
  {
    img: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600&q=80',
    title: 'Pour Over',
    subtitle: 'Precision brewing',
  },
  {
    img: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=600&q=80',
    title: 'Desserts',
    subtitle: 'Made with love',
  },
  {
    img: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?w=600&q=80',
    title: 'Organic',
    subtitle: 'Farm to cup',
  },
];

const Gallery = () => {
  return (
    <section id="gallery" className="gallery section-padding">
      <div className="section-title">
        <span>Gallery</span>
        <h2>A Glimpse Into Our World</h2>
        <p>Every corner of Cafy is designed to inspire and delight</p>
      </div>
      <div className="gallery-grid">
        {galleryItems.map((item, index) => (
          <div className={`gallery-item item-${index + 1}`} key={index}>
            <img src={item.img} alt={item.title} />
            <div className="gallery-overlay">
              <h3>{item.title}</h3>
              <p>{item.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
