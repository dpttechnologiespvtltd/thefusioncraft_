import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Calculator, MessageCircle, Sparkles } from 'lucide-react';
import { FUSION_CRAFT_CONFIG } from '../data/products';

const WHOLESALE_CATEGORIES = [
  'Showpieces & Sculptures',
  'Furniture & Seating',
  'Functional Decor & Organizers',
  'Clocks & Timepieces',
  'Lighting & Lamps',
  'Wall Decor & Art'
];

export const WholesaleCalculator = () => {
  const { targetWhatsAppLine } = useApp();

  const [quantity, setQuantity] = useState(25);
  const [selectedCategory, setSelectedCategory] = useState('Furniture & Seating');
  const [businessName, setBusinessName] = useState('');
  const [city, setCity] = useState('');

  // Tier calculation logic
  let discountPercent = 0;
  let tierLabel = 'Direct Factory Base Rate';
  let tierBadge = 'Standard Order';

  if (quantity >= 50) {
    discountPercent = 30;
    tierLabel = 'Tier 3: Exporter & Master Wholesale';
    tierBadge = 'Maximum Savings (30% OFF)';
  } else if (quantity >= 25) {
    discountPercent = 20;
    tierLabel = 'Tier 2: Commercial Bulk Partner';
    tierBadge = 'High Volume (20% OFF)';
  } else if (quantity >= 10) {
    discountPercent = 10;
    tierLabel = 'Tier 1: Wholesale Starter Lot';
    tierBadge = 'Starter Wholesale (10% OFF)';
  }

  const handleSendCalculatorInquiry = (e) => {
    e.preventDefault();
    const discountLine = discountPercent > 0 ? `${discountPercent}% Volume Discount` : 'Direct Factory Base Rate';
    const text =
`Namaste The Fusion Craft! 🙏
I would like to request a bulk wholesale quotation:

• Category: ${selectedCategory}
• Desired Quantity: ${quantity} units
• Calculated Tier: ${tierLabel} (${discountLine})
• Quotation: Price on Request
${businessName ? `• Business/Buyer Name: ${businessName}\n` : ''}${city ? `• Delivery City/State: ${city}\n` : ''}
• Store Reference: Sarvaria Market, Vishwas Nagar, Shahdara, Delhi
Please confirm actual manufacturing rates, packaging options, and dispatch timeline. Thank you!`;

    window.open(`https://wa.me/91${targetWhatsAppLine}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section className="wholesale-section" id="wholesale">
      <div className="wholesale-pattern-bg"></div>
      <div className="container wholesale-container">
        {/* Left Col: Explanations & Perks */}
        <div className="wholesale-text-col">
          <div className="section-tag-gold">B2B & WHOLESALE DIRECTORY</div>
          <h2 className="wholesale-heading">
            Direct Manufacturing Rates & Bulk Orders
            <span className="wholesale-sub">थोक और मैन्युफैक्चरिंग रेट पर विशेष छूट</span>
          </h2>
          <p className="wholesale-p">
            Whether you are designing a boutique cafe, organizing 200 wedding gift hampers, or stocking your retail handicraft gallery, <strong>The Fusion Craft</strong> supplies direct from our Shahdara manufacturing facility with zero middleman commissions.
          </p>

          <ul className="wholesale-perks-list">
            <li>
              <div className="perk-icon">✓</div>
              <div>
                <strong>Factory Direct Margins:</strong> Guaranteed genuine wholesale prices on Sarkanda furniture, cane lamps, and showpieces.
              </div>
            </li>
            <li>
              <div className="perk-icon">✓</div>
              <div>
                <strong>Custom Dimensions & Polishes:</strong> Bespoke mudda heights, custom basket weaves, or custom lacquer colors available on volume orders.
              </div>
            </li>
            <li>
              <div className="perk-icon">✓</div>
              <div>
                <strong>Safe PAN India Transport:</strong> Multi-layer bubble and corrugated packaging dispatched safely to all states and territories.
              </div>
            </li>
            <li>
              <div className="perk-icon">✓</div>
              <div>
                <strong>Video Call Inspection:</strong> Inspect finish, durability, and raw materials live via WhatsApp video prior to bulk dispatch.
              </div>
            </li>
          </ul>

          <div className="wholesale-direct-phones">
            <div className="phone-card">
              <span className="phone-title">Primary Wholesale Desk</span>
              <a href={`tel:${FUSION_CRAFT_CONFIG.phone1}`} className="phone-number">📞 +91 {FUSION_CRAFT_CONFIG.phone1}</a>
            </div>
            <div className="phone-card">
              <span className="phone-title">Dispatch & Transport Line</span>
              <a href={`tel:${FUSION_CRAFT_CONFIG.phone2}`} className="phone-number">📞 +91 {FUSION_CRAFT_CONFIG.phone2}</a>
            </div>
          </div>
        </div>

        {/* Right Col: Interactive Calculator */}
        <div className="wholesale-form-card">
          <div className="form-card-header">
            <span className="form-badge">
              <Calculator size={13} className="inline-icon mr-1" />
              Interactive Wholesale Calculator
            </span>
            <h3>Estimate Your Bulk Order Tier</h3>
            <p>Slide quantity to see volume discount tiers and send for an instant quote.</p>
          </div>

          <form onSubmit={handleSendCalculatorInquiry} className="wholesale-form">
            <div className="form-group">
              <label>Select Category of Interest</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                {WHOLESALE_CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <div className="calc-slider-header">
                <label>Order Quantity: <strong>{quantity} Units</strong></label>
                <span className="tier-tag">{tierBadge}</span>
              </div>
              <input
                type="range"
                min="5"
                max="150"
                step="5"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="quantity-range-slider"
              />
              <div className="calc-preset-btns">
                {[10, 25, 50, 100].map(val => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setQuantity(val)}
                    className={`preset-btn ${quantity === val ? 'active' : ''}`}
                  >
                    {val} pcs
                  </button>
                ))}
              </div>
            </div>

            {/* Calculated Result Card */}
            <div className="calc-summary-card">
              <div className="calc-summary-row">
                <span>Calculated Wholesale Tier:</span>
                <strong>{tierLabel}</strong>
              </div>
              <div className="calc-summary-row">
                <span>Volume Discount Level:</span>
                <span className="unit-price-accent">
                  {discountPercent > 0 ? `${discountPercent}% Volume Discount` : 'Base Factory Tier'}
                </span>
              </div>
              <div className="calc-summary-row highlight">
                <span>Order Quotation:</span>
                <strong className="total-price">Confirmed on WhatsApp</strong>
              </div>
              {discountPercent > 0 && (
                <div className="calc-savings-alert">
                  <Sparkles size={14} />
                  <span>You qualify for {discountPercent}% bulk tier savings on this lot!</span>
                </div>
              )}
            </div>

            <div className="form-row">
              <div className="form-group">
                <input
                  type="text"
                  placeholder="Your Name / Business (Optional)"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                />
              </div>
              <div className="form-group">
                <input
                  type="text"
                  placeholder="Delivery City (Optional)"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
              </div>
            </div>

            <button type="submit" className="btn btn-wa-submit">
              <MessageCircle size={18} />
              <span>Send This Bulk Inquiry on WhatsApp</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
