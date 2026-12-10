import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Search, Bookmark, MessageCircle, Moon, Sun, Menu, X } from 'lucide-react';
import { FUSION_CRAFT_CONFIG } from '../data/products';

const NAV_LINKS = [
  { href: '#home', label: 'HOME' },
  { href: '#about', label: 'ABOUT US' },
  { href: '#catalog', label: 'OUR PRODUCTS' },
  { href: '#categories', label: 'CATEGORIES' },
  { href: '#gallery', label: 'GALLERY' },
  { href: '#contact', label: 'CONTACT US' }
];

export const Navbar = () => {
  const {
    theme,
    toggleTheme,
    inquiryItems,
    setIsDrawerOpen,
    searchQuery,
    setSearchQuery
  } = useApp();

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const totalInquiryCount = inquiryItems.reduce((acc, curr) => acc + curr.quantity, 0);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const catalogEl = document.getElementById('catalog');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`site-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container header-container">
        {/* Brand Logo */}
        <a href="#home" className="brand-logo" aria-label="The Fusion Craft — Crafted to be Unique Home">
          <img
            src="assets/images/logo.png"
            alt="The Fusion Craft — Crafted to be Unique"
            className="brand-logo-img"
            decoding="async"
          />
        </a>

        {/* Desktop Navigation */}
        <nav className="desktop-nav" aria-label="Main Navigation">
          {NAV_LINKS.map(link => (
            <a key={link.href} href={link.href} className="nav-item">
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions Group */}
        <div className="header-actions">
          {/* Search Trigger */}
          <button
            onClick={() => setIsSearchOpen(prev => !prev)}
            className={`action-btn-minimal ${isSearchOpen ? 'active' : ''}`}
            title="Search Products"
            aria-label="Toggle Search Tray"
          >
            <Search size={18} strokeWidth={1.8} />
          </button>

          {/* Inquiry Cart / Wishlist Drawer Trigger */}
          <button
            onClick={() => setIsDrawerOpen(true)}
            className="action-btn-minimal wishlist-btn"
            title="View Inquiry List"
            aria-label="View Inquiry Cart"
          >
            <Bookmark size={18} strokeWidth={1.8} />
            {totalInquiryCount > 0 && (
              <span className="wishlist-badge animate-pop">{totalInquiryCount}</span>
            )}
          </button>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="action-btn-minimal theme-toggle-btn"
            title={theme === 'light' ? 'Switch to Obsidian Espresso Dark Mode' : 'Switch to Warm Ivory Light Mode'}
            aria-label="Toggle Theme"
          >
            {theme === 'light' ? <Moon size={17} strokeWidth={1.8} /> : <Sun size={17} className="text-gold" />}
          </button>

          {/* Main WhatsApp Header CTA */}
          <a
            href={`https://wa.me/91${FUSION_CRAFT_CONFIG.phone1}?text=${encodeURIComponent('Hello The Fusion Craft, I am browsing your website and would like your catalog & wholesale price list.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="header-wa-cta"
          >
            <MessageCircle size={15} strokeWidth={2} />
            <span>WHATSAPP</span>
          </a>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsMobileMenuOpen(prev => !prev)}
            className="mobile-hamburger"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      {/* Expandable Search Tray */}
      <div className={`header-search-tray ${isSearchOpen ? 'open' : ''}`}>
        <div className="container search-tray-inner">
          <Search size={19} className="search-input-icon" />
          <form onSubmit={handleSearchSubmit} className="search-form-full">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search handcrafted items: mudda chair, cane lamp, elephant, basket, desk holder..."
              autoFocus={isSearchOpen}
            />
          </form>
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="search-clear-btn"
              title="Clear Search"
            >
              &times;
            </button>
          )}
        </div>
      </div>

      {/* Mobile Drawer Panel */}
      {isMobileMenuOpen && (
        <div className="mobile-nav-panel open">
          <div className="mobile-nav-links">
            {NAV_LINKS.map(link => (
              <a
                key={link.href}
                href={link.href}
                className="mob-link"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#wholesale"
              className="mob-link"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              WHOLESALE &amp; BULK
            </a>
          </div>
          <div className="mobile-nav-footer">
            <a
              href={`https://wa.me/91${FUSION_CRAFT_CONFIG.phone1}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mob-wa-btn"
            >
              <MessageCircle size={18} />
              <span>Chat on WhatsApp: {FUSION_CRAFT_CONFIG.phone1}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
