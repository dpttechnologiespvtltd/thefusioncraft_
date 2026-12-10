import React from 'react';
import { useApp } from '../context/AppContext';
import { X, Phone, MessageCircle, MapPin } from 'lucide-react';
import { FUSION_CRAFT_CONFIG } from '../data/products';

export const BannerModal = () => {
  const { isBannerModalOpen, setIsBannerModalOpen } = useApp();

  if (!isBannerModalOpen) return null;

  return (
    <div className="modal-backdrop open" onClick={() => setIsBannerModalOpen(false)}>
      <div className="modal-card banner-modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={() => setIsBannerModalOpen(false)}
          className="modal-close-btn"
          aria-label="Close poster"
        >
          <X size={20} />
        </button>

        <div className="banner-modal-content">
          <img
            src="assets/images/banner.jpg"
            alt="The Fusion Craft Official Poster"
            className="banner-enlarged-img"
          />
          <div className="banner-modal-details">
            <h3>THE FUSION CRAFT (द फ्यूजन क्राफ्ट)</h3>
            <p className="tagline">थोक और मैन्युफैक्चरिंग रेट पर प्रीमियम सामान उपलब्ध !</p>
            <div className="banner-modal-location">
              <MapPin size={14} className="inline-icon" />
              <span>4/41, Ground Floor, Sarvaria Market, Bazar Gali, Vishwas Nagar, Shahdara, Delhi-110032</span>
            </div>
            <div className="banner-modal-phones">
              <a href={`tel:${FUSION_CRAFT_CONFIG.phone1}`} className="banner-phone-pill">
                <Phone size={13} /> {FUSION_CRAFT_CONFIG.phone1}
              </a>
              <a href={`tel:${FUSION_CRAFT_CONFIG.phone2}`} className="banner-phone-pill">
                <Phone size={13} /> {FUSION_CRAFT_CONFIG.phone2}
              </a>
              <a
                href={`https://wa.me/91${FUSION_CRAFT_CONFIG.phone1}?text=${encodeURIComponent('Hello The Fusion Craft, I am inquiring about your products.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="banner-wa-pill"
              >
                <MessageCircle size={14} /> WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
