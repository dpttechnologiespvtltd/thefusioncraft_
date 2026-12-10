import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, MessageCircle, Trash2, Copy, Check, ShoppingBag, Sparkles } from 'lucide-react';
import { FUSION_CRAFT_CONFIG, resolveProductPriceUnit, getPriceUnitLabel } from '../data/products';

export const InquiryDrawer = () => {
  const {
    isDrawerOpen,
    setIsDrawerOpen,
    inquiryItems,
    removeFromInquiry,
    updateInquiryQuantity,
    updateInquiryNote,
    clearInquiry,
    targetWhatsAppLine,
    setTargetWhatsAppLine,
    sendBulkWhatsApp,
    addToast
  } = useApp();

  const [copied, setCopied] = useState(false);

  if (!isDrawerOpen) return null;

  const totalUnits = inquiryItems.reduce((acc, curr) => acc + curr.quantity, 0);
  const totalEstimatedCost = inquiryItems.reduce(
    (acc, curr) => acc + (curr.price || curr.estimatedPrice || 0) * curr.quantity,
    0
  );

  const handleCopyText = () => {
    let itemsText = inquiryItems.map((item, idx) => {
      const unitLabel = getPriceUnitLabel(resolveProductPriceUnit(item));
      const priceStr = item.price > 0 ? `₹${item.price.toLocaleString('en-IN')} ${unitLabel}` : 'Price on Request';
      let str = `${idx + 1}. ${item.name} (ID: ${item.id}) | Price: ${priceStr} | Qty: ${item.quantity} | Size: ${item.size || 'Standard'}`;
      if (item.selectedColor) {
        str += ` | Finish: ${item.selectedColor}`;
      }
      if (item.customNote && item.customNote.trim()) {
        str += ` (Note: ${item.customNote.trim()})`;
      }
      return str;
    }).join('\n');

    const fullText =
`THE FUSION CRAFT (द फ्यूजन क्राफ्ट) - Bulk Order Inquiry
Store: Sarvaria Market, Vishwas Nagar, Shahdara, Delhi-110032
Hotlines: 9625410105 / 9625210105

Selected Items (${inquiryItems.length} Models, ${totalUnits} Units):
${itemsText}

Estimated Base Total: ${totalEstimatedCost > 0 ? `₹${totalEstimatedCost.toLocaleString('en-IN')}` : 'Price on Request'}`;

    navigator.clipboard.writeText(fullText);
    setCopied(true);
    addToast('Inquiry summary copied to clipboard!');
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <aside className="inquiry-drawer-backdrop open" onClick={() => setIsDrawerOpen(false)}>
      <div className="inquiry-drawer" onClick={(e) => e.stopPropagation()}>
        {/* Drawer Header */}
        <div className="drawer-header">
          <div className="drawer-title-group">
            <ShoppingBag size={22} className="text-primary" />
            <h3>My Inquiry List ({inquiryItems.length})</h3>
          </div>
          <button
            onClick={() => setIsDrawerOpen(false)}
            className="drawer-close-btn"
            aria-label="Close Inquiry Drawer"
          >
            <X size={22} />
          </button>
        </div>

        {/* Tip Banner */}
        <div className="drawer-intro-tip">
          <span>💡 Tip: Add multiple items, enter desired quantities & custom notes, then send in 1 click to WhatsApp for wholesale rates!</span>
        </div>

        {/* Items List */}
        <div className="drawer-items-list">
          {inquiryItems.length === 0 ? (
            <div className="drawer-empty-view">
              <span className="empty-basket-icon">🧺</span>
              <p>Your inquiry list is empty.</p>
              <small>Click "+ Inquiry Cart" on any product card to build your customized bulk quote.</small>
            </div>
          ) : (
            inquiryItems.map(item => (
              <div key={item.id} className="drawer-item-card">
                <img src={item.image} alt={item.name} className="drawer-item-img" />
                <div className="drawer-item-info">
                  <span className="drawer-item-cat">{item.category}</span>
                  <h4>{item.name}</h4>
                  <div className="drawer-item-price-tag">
                    {item.price > 0
                      ? `₹${item.price.toLocaleString('en-IN')} ${getPriceUnitLabel(resolveProductPriceUnit(item))}`
                      : 'Price on Request'}
                  </div>

                  {/* Quantity Stepper */}
                  <div className="drawer-item-stepper">
                    <button
                      className="step-btn"
                      onClick={() => updateInquiryQuantity(item.id, -1)}
                    >
                      -
                    </button>
                    <span className="step-qty">{item.quantity}</span>
                    <button
                      className="step-btn"
                      onClick={() => updateInquiryQuantity(item.id, 1)}
                    >
                      +
                    </button>
                  </div>

                  {/* Item Custom Note Input */}
                  <input
                    type="text"
                    className="drawer-item-note-input"
                    placeholder="Specific requests (colors, custom size)..."
                    value={item.customNote || ''}
                    onChange={(e) => updateInquiryNote(item.id, e.target.value)}
                  />
                </div>

                <button
                  onClick={() => removeFromInquiry(item.id)}
                  className="drawer-item-remove"
                  title="Remove Item"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer Actions */}
        {inquiryItems.length > 0 && (
          <div className="drawer-footer">
            <div className="drawer-summary-card">
              <div className="drawer-summary-row">
                <span>Total Items:</span>
                <strong>{inquiryItems.length} Models ({totalUnits} Units)</strong>
              </div>
              <div className="drawer-summary-row">
                <span>Estimated Value:</span>
                <strong className="summary-price">
                  {totalEstimatedCost > 0 ? `₹${totalEstimatedCost.toLocaleString('en-IN')}` : 'Price on Request'}
                </strong>
              </div>
              <small className="wholesale-discount-note">
                ⚡ Volume discounts automatically applied upon review by workshop.
              </small>
            </div>

            {/* Destination WhatsApp Line Choice */}
            <div className="wa-destination-selector">
              <label>Send inquiry to:</label>
              <div className="radio-group">
                <label className="radio-label">
                  <input
                    type="radio"
                    name="drawerWaLine"
                    value={FUSION_CRAFT_CONFIG.phone1}
                    checked={targetWhatsAppLine === FUSION_CRAFT_CONFIG.phone1}
                    onChange={() => setTargetWhatsAppLine(FUSION_CRAFT_CONFIG.phone1)}
                  />
                  <span>Line 1 ({FUSION_CRAFT_CONFIG.phone1})</span>
                </label>
                <label className="radio-label">
                  <input
                    type="radio"
                    name="drawerWaLine"
                    value={FUSION_CRAFT_CONFIG.phone2}
                    checked={targetWhatsAppLine === FUSION_CRAFT_CONFIG.phone2}
                    onChange={() => setTargetWhatsAppLine(FUSION_CRAFT_CONFIG.phone2)}
                  />
                  <span>Line 2 ({FUSION_CRAFT_CONFIG.phone2})</span>
                </label>
              </div>
            </div>

            {/* Main Action Buttons */}
            <button
              onClick={() => sendBulkWhatsApp(targetWhatsAppLine)}
              className="btn btn-wa-send-bulk"
            >
              <MessageCircle size={20} />
              <span>Send Inquiry on WhatsApp</span>
            </button>

            <div className="drawer-sub-actions">
              <button onClick={handleCopyText} className="btn-copy-summary">
                {copied ? <Check size={14} className="text-success" /> : <Copy size={14} />}
                <span>{copied ? 'Copied!' : 'Copy Summary'}</span>
              </button>
              <button onClick={clearInquiry} className="btn-clear-cart">
                Clear All
              </button>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
