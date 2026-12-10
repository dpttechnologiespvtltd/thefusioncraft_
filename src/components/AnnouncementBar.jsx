import React, { useState, useEffect } from 'react';
import { MapPin, Phone, MessageCircle, Clock } from 'lucide-react';
import { FUSION_CRAFT_CONFIG } from '../data/products';

export const AnnouncementBar = () => {
  const [isOpenNow, setIsOpenNow] = useState(true);

  useEffect(() => {
    // Check if store is open (10:00 AM to 8:30 PM Indian Standard Time)
    const now = new Date();
    // Delhi time offset +5:30
    const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
    const ist = new Date(utc + (3600000 * 5.5));
    const hours = ist.getHours();
    const minutes = ist.getMinutes();
    const currentMins = hours * 60 + minutes;
    // 10:00 AM = 600, 8:30 PM = 1230
    setIsOpenNow(currentMins >= 600 && currentMins <= 1230);
  }, []);

  return (
    <div className="top-announcement-bar">
      <div className="container announcement-content">
        <div className="announcement-left">
          <span className="badge-pill">थोक और मैन्युफैक्चरिंग रेट</span>
          <span className="announcement-text">
            <MapPin size={13} className="icon-inline" />
            Sarvaria Market, Vishwas Nagar, Shahdara, Delhi
          </span>
          <span className={`store-status-pill ${isOpenNow ? 'open' : 'closed'}`}>
            <Clock size={11} />
            <span>{isOpenNow ? 'Store Open Now • Closes 8:30 PM' : 'Opens Tomorrow 10:00 AM'}</span>
          </span>
        </div>

        <div className="announcement-right">
          <span className="hotline-label">Direct Factory Enquiries:</span>
          <a href={`tel:${FUSION_CRAFT_CONFIG.phone1}`} className="top-link">
            <Phone size={13} />
            {FUSION_CRAFT_CONFIG.phone1}
          </a>
          <span className="separator">|</span>
          <a href={`tel:${FUSION_CRAFT_CONFIG.phone2}`} className="top-link">
            {FUSION_CRAFT_CONFIG.phone2}
          </a>
          <a
            href={`https://wa.me/91${FUSION_CRAFT_CONFIG.phone1}?text=${encodeURIComponent('Hello The Fusion Craft, I would like to inquire about your products.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="top-wa-btn"
          >
            <MessageCircle size={13} />
            <span>Quick Chat</span>
          </a>
        </div>
      </div>
    </div>
  );
};
