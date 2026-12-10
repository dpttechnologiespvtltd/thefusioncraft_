import React, { useState } from 'react';
import { MessageCircle, X, Clock, ArrowRight } from 'lucide-react';
import { FUSION_CRAFT_CONFIG } from '../data/products';

export const FloatingWhatsApp = () => {
  const [isOpen, setIsOpen] = useState(false);

  const quickPrompts = [
    {
      title: 'Request Full Product Catalog',
      message: 'Hello The Fusion Craft, please share your complete catalog and photos.'
    },
    {
      title: 'Wholesale & Manufacturing Price List',
      message: 'Namaste The Fusion Craft, I am interested in wholesale pricing and MOQ for bulk orders.'
    },
    {
      title: 'Store Visit & Location',
      message: 'Hello, I am planning to visit your Shahdara store. Please share location landmarks.'
    }
  ];

  const handlePromptClick = (phone, text) => {
    window.open(`https://wa.me/91${phone}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="floating-wa-wrapper">
      {/* Floating ENQUIRE Pill Button matching luxury storefront */}
      <button
        onClick={() => setIsOpen(prev => !prev)}
        className={`floating-enquire-pill ${isOpen ? 'open' : ''}`}
        aria-label="Open WhatsApp Enquiry Options"
      >
        {isOpen ? (
          <>
            <X size={18} />
            <span>CLOSE</span>
          </>
        ) : (
          <>
            <MessageCircle size={18} strokeWidth={2.2} />
            <span>ENQUIRE</span>
          </>
        )}
      </button>

      {/* Speed Dial Popup */}
      {isOpen && (
        <div className="floating-wa-popup open">
          <div className="wa-popup-header">
            <div className="wa-popup-brand">
              <span className="wa-avatar">✦</span>
              <div>
                <strong>The Fusion Craft</strong>
                <small className="wa-active-pill">
                  <span className="green-dot"></span> Direct Workshop Desk
                </small>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="wa-popup-close"
              aria-label="Close"
            >
              &times;
            </button>
          </div>

          <div className="wa-popup-body">
            <p className="wa-welcome-text">नमस्ते! Choose a team line or tap a quick prompt to chat on WhatsApp:</p>

            <div className="wa-lines-grid">
              <a
                href={`https://wa.me/91${FUSION_CRAFT_CONFIG.phone1}?text=${encodeURIComponent('Hello The Fusion Craft, I want to inquire about your products.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="wa-line-choice"
              >
                <div className="line-choice-icon">💬</div>
                <div className="line-choice-info">
                  <span className="line-title">Line 1: {FUSION_CRAFT_CONFIG.phone1}</span>
                  <span className="line-desc">Retail Orders &amp; Catalog Enquiries</span>
                </div>
                <ArrowRight size={16} className="line-arrow" />
              </a>

              <a
                href={`https://wa.me/91${FUSION_CRAFT_CONFIG.phone2}?text=${encodeURIComponent('Hello The Fusion Craft, I want to inquire about wholesale orders.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="wa-line-choice"
              >
                <div className="line-choice-icon">📦</div>
                <div className="line-choice-info">
                  <span className="line-title">Line 2: {FUSION_CRAFT_CONFIG.phone2}</span>
                  <span className="line-desc">Wholesale, B2B &amp; Transport Dispatch</span>
                </div>
                <ArrowRight size={16} className="line-arrow" />
              </a>
            </div>

            {/* Quick Starters */}
            <div className="wa-quick-prompts-block">
              <span className="prompts-title">Instant Chat Starters:</span>
              <div className="prompt-buttons-list">
                {quickPrompts.map((p, idx) => (
                  <button
                    key={idx}
                    onClick={() => handlePromptClick(FUSION_CRAFT_CONFIG.phone1, p.message)}
                    className="prompt-pill-btn"
                  >
                    <span>⚡ {p.title}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="wa-popup-footer">
            <span className="wa-guarantee-note">
              <Clock size={11} className="inline-icon" /> Fast reply during store hours (10 AM - 8:30 PM)
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
