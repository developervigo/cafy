import React, { useState } from 'react';
import './Menu.css';

const menuData = {
  coffee: [
    { name: 'Espresso', desc: 'Rich, bold single shot of pure coffee', price: '₹149', img: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=120&q=80' },
    { name: 'Cappuccino', desc: 'Espresso with steamed milk and velvety foam', price: '₹199', img: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=120&q=80' },
    { name: 'Caramel Latte', desc: 'Smooth latte with buttery caramel drizzle', price: '₹249', img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=120&q=80' },
    { name: 'Cold Brew', desc: '24-hour steeped coffee, smooth and refreshing', price: '₹229', img: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=120&q=80' },
    { name: 'Mocha', desc: 'Espresso, chocolate, steamed milk and whipped cream', price: '₹259', img: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=120&q=80' },
    { name: 'Affogato', desc: 'Vanilla gelato drowned in hot espresso', price: '₹279', img: 'https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=120&q=80' },
  ],
  food: [
    { name: 'Avocado Toast', desc: 'Sourdough with smashed avocado and poached egg', price: '₹299', img: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=120&q=80' },
    { name: 'Croissant', desc: 'Freshly baked butter croissant, flaky perfection', price: '₹149', img: 'https://images.unsplash.com/photo-1555507036-ab1f4038024a?w=120&q=80' },
    { name: 'Panini Sandwich', desc: 'Grilled panini with mozzarella and pesto', price: '₹349', img: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=120&q=80' },
    { name: 'Acai Bowl', desc: 'Blended acai topped with fresh fruits and granola', price: '₹329', img: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=120&q=80' },
    { name: 'Tiramisu', desc: 'Classic Italian dessert with espresso-soaked layers', price: '₹279', img: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=120&q=80' },
    { name: 'Cheesecake', desc: 'New York style with berry compote', price: '₹299', img: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=120&q=80' },
  ],
  drinks: [
    { name: 'Matcha Latte', desc: 'Premium Japanese matcha with oat milk', price: '₹249', img: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=120&q=80' },
    { name: 'Fresh Juice', desc: 'Cold-pressed seasonal fruit blend', price: '₹199', img: 'https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=120&q=80' },
    { name: 'Chai Latte', desc: 'Spiced masala chai with frothy milk', price: '₹179', img: 'https://images.unsplash.com/photo-1557006021-b85faa2bc5e2?w=120&q=80' },
    { name: 'Smoothie Bowl', desc: 'Thick blended fruits with crunchy toppings', price: '₹289', img: 'https://images.unsplash.com/photo-1511690743698-d9d18f7e20f1?w=120&q=80' },
    { name: 'Hot Chocolate', desc: 'Belgian chocolate with marshmallows', price: '₹219', img: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=120&q=80' },
    { name: 'Iced Tea', desc: 'Freshly brewed with lemon and mint', price: '₹159', img: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=120&q=80' },
  ],
};

const Menu = () => {
  const [activeTab, setActiveTab] = useState('coffee');

  return (
    <section id="menu" className="menu section-padding">
      <div className="menu-container">
        <div className="section-title">
          <span>Our Menu</span>
          <h2>Crafted With Passion</h2>
          <p>Every item on our menu is made with the finest ingredients and lots of love</p>
        </div>

        <div className="menu-tabs">
          <button
            className={activeTab === 'coffee' ? 'active' : ''}
            onClick={() => setActiveTab('coffee')}
          >
            Coffee
          </button>
          <button
            className={activeTab === 'food' ? 'active' : ''}
            onClick={() => setActiveTab('food')}
          >
            Food
          </button>
          <button
            className={activeTab === 'drinks' ? 'active' : ''}
            onClick={() => setActiveTab('drinks')}
          >
            Drinks
          </button>
        </div>

        <div className="menu-grid">
          {menuData[activeTab].map((item, index) => (
            <div className="menu-card" key={`${activeTab}-${index}`}>
              <div className="menu-card-img">
                <img src={item.img} alt={item.name} />
              </div>
              <div className="menu-card-content">
                <div className="menu-card-header">
                  <h3>{item.name}</h3>
                  <span className="menu-price">{item.price}</span>
                </div>
                <p>{item.desc}</p>
              </div>
              <div className="menu-card-line"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
