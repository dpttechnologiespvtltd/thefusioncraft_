import React from 'react';
import { MapPin, Phone, MessageCircle, Clock, ExternalLink, Navigation } from 'lucide-react';
import { InstagramIcon } from './InstagramIcon';
import { FacebookIcon } from './FacebookIcon';
import { FUSION_CRAFT_CONFIG } from '../data/products';

export const ContactSection = () => {
  return (
    <section className="contact-section" id="contact">
      <div className="container contact-container">
        {/* Left Column: Details */}
        <div className="contact-info-col">
          <span className="section-subtitle">VISIT OUR WORKSHOP & SHOWROOM</span>
          <h2 className="section-title">Connect with The Fusion Craft</h2>
          <div className="ornament-divider align-left">
            <span>❖</span>
          </div>
          <p className="contact-lead">
            We welcome you to visit our store in Shahdara, Delhi to touch, feel, and explore our collection of Sarkanda furniture, woven lamps, and handicraft showpieces in person.
          </p>

          <div className="contact-cards-stack">
            {/* Address */}
            <div className="contact-detail-card">
              <div className="detail-icon">
                <MapPin className="text-primary" size={24} />
              </div>
              <div className="detail-content">
                <strong>Store Location</strong>
                <p>{FUSION_CRAFT_CONFIG.address}</p>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(FUSION_CRAFT_CONFIG.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="map-link-btn"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>

            {/* Dual Phone Numbers */}
            <div className="contact-detail-card">
              <div className="detail-icon">
                <Phone className="text-primary" size={24} />
              </div>
              <div className="detail-content">
                <strong>Phone & WhatsApp Contacts</strong>
                <div className="contact-action-row">
                  <div className="contact-phone-block">
                    <span className="phone-label">Primary Number:</span>
                    <a href={`tel:${FUSION_CRAFT_CONFIG.phone1}`} className="phone-link">
                      {FUSION_CRAFT_CONFIG.phone1}
                    </a>
                    <a
                      href={`https://wa.me/91${FUSION_CRAFT_CONFIG.phone1}?text=${encodeURIComponent('Hello The Fusion Craft, I want to inquire about your products.')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mini-wa-btn"
                    >
                      Chat on WhatsApp
                    </a>
                  </div>
                  <div className="contact-phone-block">
                    <span className="phone-label">Secondary Number:</span>
                    <a href={`tel:${FUSION_CRAFT_CONFIG.phone2}`} className="phone-link">
                      {FUSION_CRAFT_CONFIG.phone2}
                    </a>
                    <a
                      href={`https://wa.me/91${FUSION_CRAFT_CONFIG.phone2}?text=${encodeURIComponent('Hello The Fusion Craft, I want to inquire about your products.')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mini-wa-btn"
                    >
                      Chat on WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Timings */}
            <div className="contact-detail-card">
              <div className="detail-icon">
                <Clock className="text-primary" size={24} />
              </div>
              <div className="detail-content">
                <strong>Store Timings</strong>
                <p>Monday to Sunday: <strong>10:00 AM – 8:30 PM</strong> (Open 7 Days)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Visual Map Card + Social Links */}
        <div className="contact-map-col">
          <div className="map-card-container">
            <div className="map-header">
              <div className="map-header-dot"></div>
              <span>Shahdara Artisan Hub • Delhi 110032</span>
            </div>

            <div className="store-location-visual">
              <div className="store-badge-card">
                <div className="store-badge-title">THE FUSION CRAFT</div>
                <div className="store-badge-hindi">द फ्यूजन क्राफ्ट</div>
                <p className="store-badge-sub">Sarvaria Market, Bazar Gali, Vishwas Nagar</p>
                <div className="store-badge-tags">
                  <span className="store-tag">Wholesale Depot</span>
                  <span className="store-tag">Retail Counter</span>
                  <span className="store-tag">Custom Crafts</span>
                </div>
              </div>
            </div>

            <div className="map-cta-actions">
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(FUSION_CRAFT_CONFIG.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-block"
              >
                <Navigation size={18} />
                <span>Get Directions via Google Maps</span>
              </a>

              <div className="map-dual-wa-grid">
                <a
                  href={`https://wa.me/91${FUSION_CRAFT_CONFIG.phone1}?text=${encodeURIComponent('Hello The Fusion Craft, I am planning to visit your Shahdara store.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-wa-luxury"
                >
                  <MessageCircle size={16} />
                  <span>WhatsApp Line 1</span>
                </a>
                <a
                  href={`https://wa.me/91${FUSION_CRAFT_CONFIG.phone2}?text=${encodeURIComponent('Hello The Fusion Craft, I am planning to visit your Shahdara store.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-wa-luxury"
                >
                  <MessageCircle size={16} />
                  <span>WhatsApp Line 2</span>
                </a>
              </div>
            </div>
          </div>

          {/* Social Platforms */}
          <div className="contact-detail-card">
            <div className="detail-icon">
              <InstagramIcon className="text-primary" size={24} />
            </div>
            <div className="detail-content">
              <strong>Instagram</strong>
              <p>See our latest handcrafted pieces, workshop updates &amp; decor styling on {FUSION_CRAFT_CONFIG.instagramHandle}.</p>
              <a
                href={FUSION_CRAFT_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="map-link-btn"
              >
                <span>Follow {FUSION_CRAFT_CONFIG.instagramHandle}</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </div>

          <div className="contact-detail-card">
            <div className="detail-icon">
              <FacebookIcon className="text-primary" size={24} />
            </div>
            <div className="detail-content">
              <strong>Facebook</strong>
              <p>Follow The Fusion Craft on Facebook for new arrivals, handcrafted furniture showcases &amp; festive collections.</p>
              <a
                href={FUSION_CRAFT_CONFIG.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="map-link-btn"
              >
                <span>Visit Facebook Page</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
