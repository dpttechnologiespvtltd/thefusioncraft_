import React from 'react';

export const AboutSection = () => {
  return (
    <section className="about-section" id="about">
      <div className="container about-container">
        {/* Left Column: Visual Staging */}
        <div className="about-image-col">
          <div className="about-image-composition">
            <div className="about-main-img-card">
              <img
                src="assets/products/furniture/fc_018_handwoven_bamboo_mudda_chair.jpg"
                alt="Handcrafted Sarkanda Mudda Chair"
                className="about-img-main"
              />
              <div className="craft-stamp">
                <span>HERITAGE CRAFT</span>
                <strong>SARKANDA</strong>
                <span>SHAHDARA, DELHI</span>
              </div>
            </div>
            <div className="about-sub-img-card">
              <img
                src="assets/products/showpieces/fc_001_abstract_face_sculpture_set.jpg"
                alt="Artisan Showpiece Decor"
                className="about-img-sub"
              />
            </div>
          </div>
        </div>

        {/* Right Column: Artisan Narrative */}
        <div className="about-text-col">
          <span className="section-subtitle">OUR HERITAGE & ARTISANS</span>
          <h2 className="section-title">Rooted in Tradition, Crafted for Modern Living</h2>
          <div className="ornament-divider align-left">
            <span>❖</span>
          </div>
          <p className="lead-text">
            At <strong>The Fusion Craft (द फ्यूजन क्राफ्ट)</strong>, we bridge the timeless mastery of traditional Indian craftspersons with modern aesthetic homes and conscious spaces.
          </p>
          <p>
            Situated in the historic handicraft hub of Sarvaria Market, Vishwas Nagar, Shahdara (Delhi), our workshop celebrates eco-friendly cane, wild-grown Sarkanda reed furniture, and handcrafted metal and timber decor. Each mudda chair and woven stool is constructed from sustainably harvested reed stems bound with tensile natural cordage, producing lightweight, breathable, and remarkably durable seating that outlasts synthetic furniture.
          </p>
          <p>
            Alongside furniture, our Rajasthani folk statues, Meenakari elephants, brass pen caddies, and spiritual wall medallions bring the warmth, music, and auspicious vibrancy of Indian culture directly into your living room and workplace.
          </p>

          <div className="about-stats-grid">
            <div className="stat-box">
              <span className="stat-number">88+</span>
              <span className="stat-label">Handcrafted Catalog Items</span>
            </div>
            <div className="stat-box">
              <span className="stat-number">100%</span>
              <span className="stat-label">Eco-Friendly Reeds</span>
            </div>
            <div className="stat-box">
              <span className="stat-number">0%</span>
              <span className="stat-label">Middlemen Markup</span>
            </div>
            <div className="stat-box">
              <span className="stat-number">24/7</span>
              <span className="stat-label">WhatsApp Assistance</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
