import React, { useState, useRef, useEffect, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { Bookmark, MessageCircle, Eye, Compass, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { formatProductPrice, hasValidPrice, getPriceUnitLabel, resolveProductPriceUnit, getProductGallery } from '../data/products';

export const ProductCard = ({ product }) => {
  const {
    inquiryItems,
    addToInquiry,
    removeFromInquiry,
    setSelectedProductModal,
    setRoomVisualizerProduct,
    sendSingleWhatsApp
  } = useApp();

  const galleryImages = useMemo(() => getProductGallery(product), [product]);
  const hasMultipleImages = galleryImages.length > 1;
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef(null);
  const touchStartXRef = useRef(0);
  const didSwipeRef = useRef(false);

  useEffect(() => {
    setActiveIndex(0);
    if (trackRef.current) {
      trackRef.current.scrollLeft = 0;
    }
  }, [product.id]);

  const isSaved = inquiryItems.some(item => item.id === product.id);

  const handleToggleInquiry = (e) => {
    e.stopPropagation();
    if (isSaved) {
      removeFromInquiry(product.id);
    } else {
      addToInquiry(product, 1);
    }
  };

  const scrollToSlide = (targetIdx, e) => {
    if (e) e.stopPropagation();
    if (!hasMultipleImages) return;
    const total = galleryImages.length;
    const wrapped = ((targetIdx % total) + total) % total;
    setActiveIndex(wrapped);
    if (trackRef.current) {
      trackRef.current.scrollTo({
        left: wrapped * trackRef.current.clientWidth,
        behavior: 'smooth'
      });
    }
  };

  const handleTrackScroll = () => {
    const el = trackRef.current;
    if (!el || el.clientWidth <= 0) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    const clamped = Math.max(0, Math.min(idx, galleryImages.length - 1));
    if (clamped !== activeIndex) {
      setActiveIndex(clamped);
    }
  };

  const handleMediaTouchStart = (e) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? 0;
    didSwipeRef.current = false;
  };

  const handleMediaTouchMove = (e) => {
    const currentX = e.touches[0]?.clientX ?? 0;
    if (Math.abs(currentX - touchStartXRef.current) > 12) {
      didSwipeRef.current = true;
    }
  };

  const handleMediaClick = () => {
    if (didSwipeRef.current) {
      didSwipeRef.current = false;
      return;
    }
    setSelectedProductModal(product);
  };

  return (
    <article className="product-card" data-id={product.id}>
      {/* Product Image / Scrollable Multi-Angle Carousel Wrap */}
      <div
        className="product-media-wrap"
        onClick={handleMediaClick}
        onTouchStart={handleMediaTouchStart}
        onTouchMove={handleMediaTouchMove}
      >
        <div
          ref={trackRef}
          className="product-media-track"
          onScroll={handleTrackScroll}
        >
          {galleryImages.map((item, idx) => (
            <div key={item.id || idx} className="product-media-slide">
              <img
                src={item.src}
                alt={idx === 0 ? product.name : `${product.name} view ${idx + 1}`}
                className={`product-img ${item.isSpecSheet ? 'product-img-spec' : ''}`}
                loading="lazy"
                draggable={false}
              />
            </div>
          ))}
        </div>

        <span className="product-badge-tag">{product.badge || 'Handcrafted'}</span>
        {product.colorVariants && (
          <span className="product-variant-tag">2 Finishes</span>
        )}

        {/* Wishlist / Inquiry Toggle Button */}
        <button
          onClick={handleToggleInquiry}
          className={`product-quick-wish-btn ${isSaved ? 'saved' : ''}`}
          title={isSaved ? 'In Inquiry List (Click to Remove)' : 'Add to Inquiry List'}
          aria-label="Toggle Inquiry Item"
        >
          {isSaved ? <Check size={16} /> : <Bookmark size={16} />}
        </button>

        {/* Left / Right Scroll Arrows & Dots */}
        {hasMultipleImages && (
          <>
            <button
              type="button"
              className="card-carousel-arrow prev"
              onClick={(e) => scrollToSlide(activeIndex - 1, e)}
              aria-label={`Previous image of ${product.name}`}
              title="Previous image"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              className="card-carousel-arrow next"
              onClick={(e) => scrollToSlide(activeIndex + 1, e)}
              aria-label={`Next image of ${product.name}`}
              title="Next image"
            >
              <ChevronRight size={16} />
            </button>

            <div className="card-carousel-dots" onClick={(e) => e.stopPropagation()}>
              {galleryImages.map((item, idx) => (
                <button
                  key={item.id || idx}
                  type="button"
                  className={`card-carousel-dot ${idx === activeIndex ? 'active' : ''}`}
                  onClick={(e) => scrollToSlide(idx, e)}
                  aria-label={`Show image ${idx + 1} of ${galleryImages.length}`}
                  aria-current={idx === activeIndex ? 'true' : undefined}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Body Details */}
      <div className="product-card-body">
        <div className="product-category-row">
          <span className="product-cat-name">{product.subcategory || product.category}</span>
          <span className="product-id-tag">{String(product.id).startsWith('FC-') ? product.id : `#${product.id}`}</span>
        </div>

        <h3
          className="product-title"
          onClick={() => setSelectedProductModal(product)}
        >
          {product.name}
        </h3>

        <div className="product-meta-pills">
          <span className="product-size-badge">
            <span>📏</span>
            <span>{product.size || 'Standard'}</span>
          </span>
          <span className="product-mat-badge">
            <span>🌿</span>
            <span>{product.material}</span>
          </span>
        </div>

        <p className="product-desc">{product.description}</p>

        <div className="product-price-row">
          <div className="price-tag-group">
            <span className="price-label">{hasValidPrice(product.price) ? 'Price:' : 'Direct Rate:'}</span>
            <span className="price-val">
              {hasValidPrice(product.price) ? (
                <>{formatProductPrice(product.price)} <small className="price-tax">{getPriceUnitLabel(resolveProductPriceUnit(product))}</small></>
              ) : (
                'Price on Request'
              )}
            </span>
          </div>
          <button
            onClick={() => setRoomVisualizerProduct(product)}
            className="room-preview-btn"
            title="Preview inside a Room / Cafe"
          >
            <Compass size={14} />
            <span>Room View</span>
          </button>
        </div>

        {/* Action Buttons */}
        <div className="product-card-actions">
          <button
            onClick={() => sendSingleWhatsApp(product)}
            className="btn-card-wa"
            title="Inquire on WhatsApp"
          >
            <MessageCircle size={16} />
            <span>WhatsApp Inquiry</span>
          </button>

          <div className="dual-card-btns">
            <button
              onClick={() => setSelectedProductModal(product)}
              className="btn-card-details"
            >
              <Eye size={14} />
              <span>Details</span>
            </button>
            <button
              onClick={handleToggleInquiry}
              className={`btn-card-inquiry-add ${isSaved ? 'active' : ''}`}
            >
              <span>{isSaved ? '✓ Added' : '+ Inquiry Cart'}</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
