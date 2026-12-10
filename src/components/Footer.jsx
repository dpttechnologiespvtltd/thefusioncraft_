import React from 'react';
import { useApp } from '../context/AppContext';
import { FUSION_CRAFT_CONFIG, FUSION_CRAFT_CATEGORIES } from '../data/products';

export const Footer = () => {
  const { setActiveCategory, setSearchQuery, setSelectedMaterial } = useApp();
  const productCollections = FUSION_CRAFT_CATEGORIES.filter(cat => cat.id !== 'all');

  const handleCategoryClick = (catId) => {
    setActiveCategory(catId);
    setSelectedMaterial('All Materials');
    setSearchQuery('');
    const catalogEl = document.getElementById('catalog');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="site-footer">
      <div className="container footer-container">
        {/* Brand Bio */}
        <div className="footer-brand-col">
          <div className="footer-logo">
            <div className="footer-logo-badge">
              <img
                src="assets/images/logo.png"
                alt="The Fusion Craft — Crafted to be Unique"
                className="footer-logo-img"
                loading="lazy"
              />
            </div>
            <div>
              <span className="footer-logo-title">THE FUSION CRAFT</span>
              <span className="footer-logo-hindi">द फ्यूजन क्राफ्ट</span>
            </div>
          </div>
          <p className="footer-desc">
            Premier manufacturers and wholesale suppliers of traditional Sarkanda mudda furniture, handcrafted cane lamps, woven baskets, and artistic Indian showpieces.
          </p>
          <div className="footer-slogan">
            “थोक और मैन्युफैक्चरिंग रेट पर प्रीमियम सामान उपलब्ध !”
          </div>
        </div>

        {/* Collections */}
        <div className="footer-links-col">
          <h4>Product Collections</h4>
          <ul>
            {productCollections.map((cat) => (
              <li key={cat.id}>
                <button onClick={() => handleCategoryClick(cat.id)} className="footer-link-btn">
                  {cat.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-links-col">
          <h4>Direct Contacts</h4>
          <ul>
            <li>
              <strong>WhatsApp 1:</strong>{' '}
              <a href={`https://wa.me/91${FUSION_CRAFT_CONFIG.phone1}`} target="_blank" rel="noopener noreferrer">
                +91 {FUSION_CRAFT_CONFIG.phone1}
              </a>
            </li>
            <li>
              <strong>WhatsApp 2:</strong>{' '}
              <a href={`https://wa.me/91${FUSION_CRAFT_CONFIG.phone2}`} target="_blank" rel="noopener noreferrer">
                +91 {FUSION_CRAFT_CONFIG.phone2}
              </a>
            </li>
            <li>
              <strong>Call:</strong> {FUSION_CRAFT_CONFIG.phone1} / {FUSION_CRAFT_CONFIG.phone2}
            </li>
            <li>
              <strong>Address:</strong> {FUSION_CRAFT_CONFIG.address}
            </li>
            <li>
              <strong>Instagram:</strong>{' '}
              <a href={FUSION_CRAFT_CONFIG.instagramUrl} target="_blank" rel="noopener noreferrer">
                {FUSION_CRAFT_CONFIG.instagramHandle}
              </a>
            </li>
            <li>
              <strong>Facebook:</strong>{' '}
              <a href={FUSION_CRAFT_CONFIG.facebookUrl} target="_blank" rel="noopener noreferrer">
                The Fusion Craft
              </a>
            </li>
            <li>
              <strong>Store Hours:</strong> 10:00 AM - 8:30 PM (Daily)
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom-bar">
        <div className="container footer-bottom-inner">
          <p>&copy; 2026 The Fusion Craft (द फ्यूजन क्राफ्ट). All Rights Reserved.</p>
          <p className="made-in-india">
            <span>Proudly Handcrafted in India</span>
            <span className="flag-icon">🇮🇳</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
