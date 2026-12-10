import React from 'react';
import { ArrowRight, ShieldCheck, Heart, Sparkles } from 'lucide-react';
import { FUSION_CRAFT_PRODUCTS } from '../data/products';

export const Hero = () => {
  const totalDesigns = FUSION_CRAFT_PRODUCTS.length;

  return (
    <section className="hero-section" id="home">
      {/* Subtle architectural dot matrix & warm ambient glow */}
      <div className="hero-bg-overlay" aria-hidden="true"></div>
      <div className="hero-ambient-glow" aria-hidden="true"></div>

      <div className="container hero-container">
        {/* Left Editorial Column */}
        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="eyebrow-line" aria-hidden="true"></span>
            <span>FROM SKILLED HANDS TO BEAUTIFUL HOMES</span>
          </div>

          <h1 className="hero-display-title">
            <span className="title-line-main">India’s craft.</span>
            <em className="title-line-accent">Reimagined.</em>
          </h1>

          <p className="hero-subtitle">
            Discover beautiful handcrafted furniture, soulful décor and timeless objects for contemporary living.
          </p>

          <div className="hero-cta-group">
            <a href="#catalog" className="btn-editorial-gold">
              <span>EXPLORE OUR COLLECTION</span>
              <ArrowRight size={16} className="cta-arrow" />
            </a>
            <a href="#wholesale" className="btn-editorial-outline">
              <span>CONTACT FOR WHOLESALE</span>
            </a>
          </div>

          {/* Subtle Bottom Trust Values */}
          <div className="hero-trust-row">
            <div className="hero-trust-item">
              <ShieldCheck size={15} className="trust-glyph" />
              <span>PREMIUM QUALITY</span>
            </div>
            <div className="hero-trust-item">
              <Heart size={15} className="trust-glyph" />
              <span>DIRECT FROM MAKERS</span>
            </div>
            <div className="hero-trust-item">
              <Sparkles size={15} className="trust-glyph" />
              <span>HANDCRAFTED IN INDIA</span>
            </div>
          </div>
        </div>

        {/* Right Arched Craft Showcase */}
        <div className="hero-visual">
          <div className="arch-showcase-wrap">
            {/* Decorative thin outer gold arch hairline */}
            <div className="arch-gold-halo" aria-hidden="true"></div>

            <a
              href="#catalog"
              className="arch-frame"
              aria-label="Explore handcrafted lamps, Sarkanda furniture and heritage decor"
            >
              <img
                src="assets/images/hero-arch.jpg"
                alt="Handcrafted woven cane pendant lamps, painted Rajasthani lampshades, Sarkanda mudda stools and artisan decor"
                className="arch-hero-img"
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
              <div className="arch-vignette" aria-hidden="true"></div>
            </a>

            {/* Overlapping Curated Designs Stat Card */}
            <a href="#catalog" className="curated-stat-card" aria-label={`Browse all ${totalDesigns}+ curated designs`}>
              <span className="curated-count">{totalDesigns}+</span>
              <span className="curated-label">
                CURATED
                <br />
                DESIGNS
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
