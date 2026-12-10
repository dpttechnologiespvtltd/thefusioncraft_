import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { X, MessageCircle, Bookmark, Compass, Check, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { FUSION_CRAFT_CONFIG, resolveProductPriceUnit, getPriceUnitLabel, getProductGallery } from '../data/products';

export const ProductModal = () => {
  const {
    selectedProductModal,
    setSelectedProductModal,
    inquiryItems,
    addToInquiry,
    removeFromInquiry,
    setRoomVisualizerProduct,
    sendSingleWhatsApp
  } = useApp();

  const [qty, setQty] = useState(1);
  const [customNote, setCustomNote] = useState('');
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [zoomStyle, setZoomStyle] = useState({ display: 'none' });
  const imgRef = useRef(null);
  const touchStartXRef = useRef(0);

  const p = selectedProductModal;

  // Ordered 4-image gallery: original photo, side, 3/4, then specification sheet last
  const galleryImages = p ? getProductGallery(p, selectedVariant) : [];

  // Reset internal state whenever selected product changes
  useEffect(() => {
    if (p) {
      setQty(1);
      setCustomNote('');
      setActiveImageIndex(0);
      setSelectedVariant(p.colorVariants && p.colorVariants.length > 0 ? p.colorVariants[0] : null);
      setZoomStyle({ display: 'none' });
    }
  }, [p]);

  // Keyboard navigation (Left / Right / Escape) while modal is open
  useEffect(() => {
    if (!p) return undefined;
    const handleKeyDown = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'Escape') {
        setSelectedProductModal(null);
      } else if (e.key === 'ArrowLeft' && galleryImages.length > 1) {
        e.preventDefault();
        setActiveImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
        setZoomStyle({ display: 'none' });
      } else if (e.key === 'ArrowRight' && galleryImages.length > 1) {
        e.preventDefault();
        setActiveImageIndex((prev) => (prev + 1) % galleryImages.length);
        setZoomStyle({ display: 'none' });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [p, galleryImages.length, setSelectedProductModal]);

  if (!p) return null;

  const isSaved = inquiryItems.some(item => item.id === p.id);

  const activeGalleryItem = galleryImages[activeImageIndex] || galleryImages[0];
  const currentImage = activeGalleryItem?.src || (selectedVariant ? selectedVariant.image : p.image);

  const stepModalImage = (delta, e) => {
    if (e) e.stopPropagation();
    if (galleryImages.length <= 1) return;
    setActiveImageIndex((prev) => (prev + delta + galleryImages.length) % galleryImages.length);
    setZoomStyle({ display: 'none' });
  };

  const handleModalTouchStart = (e) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? 0;
  };

  const handleModalTouchEnd = (e) => {
    if (galleryImages.length <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const diff = touchStartXRef.current - endX;
    if (Math.abs(diff) > 36) {
      stepModalImage(diff > 0 ? 1 : -1);
    }
  };

  // Zoom lens hover handler
  const handleMouseMove = (e) => {
    if (!imgRef.current) return;
    const { left, top, width, height } = imgRef.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;

    setZoomStyle({
      display: 'block',
      backgroundPosition: `${x}% ${y}%`,
      backgroundImage: `url(${currentImage})`
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({ display: 'none' });
  };

  // Current active price: if selected variant has a valid positive price, use it; otherwise fallback to base product price
  const currentPrice = (selectedVariant && typeof selectedVariant.price === 'number' && selectedVariant.price > 0)
    ? selectedVariant.price
    : (p.price || 0);

  const currentPriceUnit = resolveProductPriceUnit(p, selectedVariant);
  const currentUnitLabel = getPriceUnitLabel(currentPriceUnit);
  const hasPrice = currentPrice > 0;

  const handleAddAndClose = () => {
    const itemToAdd = {
      ...p,
      price: currentPrice,
      priceUnit: currentPriceUnit,
      selectedColor: selectedVariant ? selectedVariant.name : p.color,
      image: selectedVariant ? selectedVariant.image : p.image
    };
    addToInquiry(itemToAdd, qty, customNote);
    setSelectedProductModal(null);
  };

  const handleWhatsApp = (line) => {
    const itemToInquire = {
      ...p,
      price: currentPrice,
      priceUnit: currentPriceUnit,
      selectedColor: selectedVariant ? selectedVariant.name : p.color,
      image: currentImage
    };
    sendSingleWhatsApp(itemToInquire, line);
  };

  return (
    <div className="modal-backdrop open" onClick={() => setSelectedProductModal(null)}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={() => setSelectedProductModal(null)}
          className="modal-close-btn"
          aria-label="Close dialog"
        >
          <X size={20} />
        </button>

        <div className="modal-product-layout">
          {/* Left Column: Image with Zoom Lens & Left/Right Gallery Controls */}
          <div className="modal-img-col">
            <div
              className="modal-zoom-container"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              onTouchStart={handleModalTouchStart}
              onTouchEnd={handleModalTouchEnd}
            >
              <img
                ref={imgRef}
                src={currentImage}
                alt={p.name}
                className="modal-main-img"
              />
              <div className="modal-zoom-lens" style={zoomStyle}></div>

              {galleryImages.length > 1 && (
                <>
                  <button
                    type="button"
                    className="modal-gallery-arrow prev"
                    onClick={(e) => stepModalImage(-1, e)}
                    onMouseEnter={() => setZoomStyle({ display: 'none' })}
                    aria-label="Previous product image"
                    title="Previous image"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    className="modal-gallery-arrow next"
                    onClick={(e) => stepModalImage(1, e)}
                    onMouseEnter={() => setZoomStyle({ display: 'none' })}
                    aria-label="Next product image"
                    title="Next image"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}
            </div>

            <div className="zoom-hint-tag">
              <Sparkles size={12} />
              <span>
                {activeGalleryItem?.isSpecSheet
                  ? 'Hover to magnify product details, dimensions, and benefits'
                  : 'Hover over photo to inspect handcrafting and finish'}
              </span>
            </div>

            {/* Clean Clickable Gallery Thumbnails (no angle labels or separate sheet tab) */}
            {galleryImages.length > 1 && (
              <div className="modal-gallery-thumbs" role="group" aria-label="Product gallery">
                {galleryImages.map((item, index) => {
                  const isActive = index === activeImageIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`gallery-thumb-btn ${isActive ? 'active' : ''}`}
                      onClick={() => {
                        setActiveImageIndex(index);
                        setZoomStyle({ display: 'none' });
                      }}
                      aria-label={`${p.name} image ${index + 1}`}
                      aria-pressed={isActive}
                    >
                      <div className="gallery-thumb-img-box">
                        <img src={item.src} alt={`${p.name} ${index + 1}`} loading="lazy" />
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            <button
              onClick={() => {
                const prod = p;
                setSelectedProductModal(null);
                setRoomVisualizerProduct(prod);
              }}
              className="btn btn-outline btn-block mt-3"
            >
              <Compass size={15} />
              <span>Preview in Room Visualizer</span>
            </button>
          </div>

          {/* Right Column: Specifications, Variants & Actions */}
          <div className="modal-details">
            <div className="modal-header-meta">
              <span className="modal-category-tag">
                {p.category} • {p.subcategory}
              </span>
              <span className="modal-id-pill">{p.id}</span>
            </div>

            <h2 className="modal-title">{p.name}</h2>
            {p.nameHindi && (
              <p className="modal-hindi-title">{p.nameHindi}</p>
            )}

            {/* Colour Variant Selection (FC-CL-039, FC-CL-042) */}
            {p.colorVariants && p.colorVariants.length > 0 && (
              <div className="modal-variants-block">
                <span className="variant-heading">Select Colourway / Finish:</span>
                <div className="variant-options-row">
                  {p.colorVariants.map(v => {
                    const isSelected = selectedVariant?.name === v.name;
                    const vPrice = (typeof v.price === 'number' && v.price > 0) ? v.price : null;
                    const vUnitLabel = getPriceUnitLabel(resolveProductPriceUnit(p, v));
                    return (
                      <button
                        key={v.name}
                        type="button"
                        className={`variant-select-chip ${isSelected ? 'active' : ''}`}
                        onClick={() => {
                          setSelectedVariant(v);
                          setActiveImageIndex(0);
                          setZoomStyle({ display: 'none' });
                        }}
                      >
                        <span
                          className="variant-swatch-circle"
                          style={{
                            backgroundColor: v.name.toLowerCase().includes('silver') ? '#C8CDD4' : '#D4AF37'
                          }}
                        ></span>
                        <span>{v.name}</span>
                        {vPrice && (
                          <span className="variant-chip-price">₹{vPrice.toLocaleString('en-IN')} {vUnitLabel}</span>
                        )}
                        {isSelected && <Check size={13} className="variant-check-icon" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="modal-price-strip">
              {hasPrice ? (
                <div className="price-prominent-wrap">
                  <div className="price-tag-big-row">
                    <span className="price-tag-big">₹{currentPrice.toLocaleString('en-IN')}</span>
                    <span className="price-unit-tag">{currentUnitLabel}</span>
                  </div>
                  <span className="price-wholesale-note">Direct Workshop &amp; Manufacturing Rate • Bulk Discounts Apply</span>
                </div>
              ) : (
                <div className="wholesale-inquiry-rate-box">
                  <span className="price-tag-big price-tag-request">Price on Request</span>
                  <span className="price-wholesale-note-bold">Direct Workshop &amp; Manufacturing Rates</span>
                  <span className="price-wholesale-sub">Instant quotation available via WhatsApp</span>
                </div>
              )}
            </div>

            {/* Verified Specifications List */}
            <div className="modal-specs-list">
              <div className="modal-spec-row">
                <span>Product Code:</span>
                <strong>{p.id}</strong>
              </div>
              <div className="modal-spec-row">
                <span>Dimensions / Size:</span>
                <strong>{p.size || 'Standard Size'}</strong>
              </div>
              <div className="modal-spec-row">
                <span>Primary Material:</span>
                <strong>{p.material}</strong>
              </div>
              <div className="modal-spec-row">
                <span>Colour / Finish:</span>
                <strong>{selectedVariant ? selectedVariant.color : p.color}</strong>
              </div>
              <div className="modal-spec-row">
                <span>Craft Hub:</span>
                <strong>Sarvaria Market, Shahdara, Delhi</strong>
              </div>
              <div className="modal-spec-row">
                <span>Availability:</span>
                <strong className="text-success">In Stock • Bulk Made on Order</strong>
              </div>
            </div>

            <p className="modal-desc-p">{p.description}</p>

            {/* Custom Notes Input for Inquiry */}
            <div className="modal-custom-note-group">
              <label>Customization / Order Notes (Optional):</label>
              <input
                type="text"
                placeholder="e.g. Need 40 units for wedding, custom polish..."
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
              />
            </div>

            {/* Quantity Stepper & Inquiry Cart Toggle */}
            <div className="modal-qty-row">
              <div className="qty-stepper-box">
                <button onClick={() => setQty(Math.max(1, qty - 1))}>-</button>
                <span>{qty}</span>
                <button onClick={() => setQty(qty + 1)}>+</button>
              </div>

              <button
                onClick={handleAddAndClose}
                className={`btn btn-secondary flex-1 ${isSaved ? 'btn-saved' : ''}`}
              >
                <Bookmark size={16} />
                <span>{isSaved ? 'Update in Inquiry Cart' : '+ Add to Inquiry Cart'}</span>
              </button>
            </div>

            {/* Direct WhatsApp Call to Actions */}
            <div className="modal-actions-group">
              <button
                onClick={() => handleWhatsApp(FUSION_CRAFT_CONFIG.phone1)}
                className="btn btn-wa-luxury"
              >
                <MessageCircle size={18} />
                <span>Chat on WhatsApp (Line 1: 9625410105)</span>
              </button>

              <button
                onClick={() => handleWhatsApp(FUSION_CRAFT_CONFIG.phone2)}
                className="btn btn-wa-secondary"
              >
                <span>Chat on WhatsApp (Line 2: 9625210105)</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
