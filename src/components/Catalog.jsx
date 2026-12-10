import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { FUSION_CRAFT_PRODUCTS, FUSION_CRAFT_CATEGORIES, FUSION_CRAFT_MATERIALS, matchesMaterialFilter } from '../data/products';
import { ProductCard } from './ProductCard';
import { Search, LayoutGrid, List, SlidersHorizontal, RotateCcw } from 'lucide-react';

export const Catalog = () => {
  const {
    activeCategory,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
    selectedMaterial,
    setSelectedMaterial,
    sortBy,
    setSortBy,
    inStockOnly,
    setInStockOnly
  } = useApp();

  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    let list = [...FUSION_CRAFT_PRODUCTS];

    // Category filter
    if (activeCategory !== 'all') {
      list = list.filter(p => p.category === activeCategory);
    }

    // Material filter
    if (selectedMaterial !== 'All Materials') {
      list = list.filter(p => matchesMaterialFilter(p, selectedMaterial));
    }

    // In-Stock Only filter
    if (inStockOnly) {
      list = list.filter(p => p.inStock);
    }

    // Search query
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.material.toLowerCase().includes(q) ||
        (p.size && p.size.toLowerCase().includes(q))
      );
    }

    // Sorting
    switch (sortBy) {
      case 'name-asc':
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        list.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'price-asc':
        list.sort((a, b) => (a.price || 0) - (b.price || 0));
        break;
      case 'price-desc':
        list.sort((a, b) => (b.price || 0) - (a.price || 0));
        break;
      case 'category':
        list.sort((a, b) => a.category.localeCompare(b.category));
        break;
      case 'featured':
      default:
        list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
    }

    return list;
  }, [activeCategory, selectedMaterial, inStockOnly, searchQuery, sortBy]);

  const handleResetFilters = () => {
    setActiveCategory('all');
    setSelectedMaterial('All Materials');
    setSearchQuery('');
    setSortBy('featured');
    setInStockOnly(false);
  };

  return (
    <section className="catalog-section" id="catalog">
      <div className="container">
        {/* Section Heading */}
        <div className="section-header text-center">
          <span className="section-subtitle">THE COMPLETE REPERTORY ({FUSION_CRAFT_PRODUCTS.length} PRODUCTS)</span>
          <h2 className="section-title">All Handcrafted Masterpieces</h2>
          <div className="ornament-divider">
            <span>❖</span>
          </div>
          <p className="section-desc">
            Explore authentic handcrafted bamboo seating, artisan lighting, vintage timepieces, and spiritual showpieces. Click any item for verified specifications, specification sheets, virtual room preview, or instant WhatsApp quotation.
          </p>
        </div>

        {/* Master Catalog Filter Controls */}
        <div className="catalog-controls-card">
          {/* Top Bar: Search Input & Controls */}
          <div className="catalog-search-row">
            <div className="catalog-search-wrapper">
              <Search size={20} className="search-icon" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products by keyword (e.g. mudda, elephant, lamp, basket, brass)..."
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="clear-input-btn visible"
                  title="Clear search"
                >
                  &times;
                </button>
              )}
            </div>

            <button
              onClick={() => setShowAdvancedFilters(prev => !prev)}
              className={`btn-toggle-filters ${showAdvancedFilters ? 'active' : ''}`}
            >
              <SlidersHorizontal size={16} />
              <span>{showAdvancedFilters ? 'Hide Filters' : 'Filters'}</span>
            </button>
          </div>

          {/* Primary Category Filter Tabs */}
          <div className="category-filter-pills" role="tablist">
            {FUSION_CRAFT_CATEGORIES.map(cat => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`filter-pill ${isActive ? 'active' : ''}`}
                  role="tab"
                  aria-selected={isActive}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.name}</span>
                  <span className="pill-count">{cat.count}</span>
                </button>
              );
            })}
          </div>

          {/* Advanced Material Filter Chips (Collapsible / Dynamic) */}
          {showAdvancedFilters && (
            <div className="advanced-filters-panel">
              <div className="filter-group-block">
                <span className="filter-group-label">Filter by Material:</span>
                <div className="material-chips-row">
                  {FUSION_CRAFT_MATERIALS.map(mat => (
                    <button
                      key={mat}
                      onClick={() => setSelectedMaterial(mat)}
                      className={`mat-chip ${selectedMaterial === mat ? 'active' : ''}`}
                    >
                      {mat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="filter-group-block inline-toggle">
                <label className="checkbox-toggle-label">
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                  />
                  <span>Show Ready Stock Only</span>
                </label>
              </div>
            </div>
          )}

          {/* Status Bar: Count, Sort, and Layout Switcher */}
          <div className="catalog-status-bar">
            <div className="results-count">
              Showing <strong>{filteredProducts.length}</strong> of {FUSION_CRAFT_PRODUCTS.length} handcrafted items
              {(activeCategory !== 'all' || selectedMaterial !== 'All Materials' || searchQuery || inStockOnly) && (
                <button onClick={handleResetFilters} className="btn-inline-reset">
                  <RotateCcw size={12} />
                  <span>Reset Filters</span>
                </button>
              )}
            </div>

            <div className="status-bar-right">
              {/* Sort Dropdown */}
              <div className="catalog-sort-group">
                <label htmlFor="catalogSort">Sort:</label>
                <select
                  id="catalogSort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="sort-select"
                >
                  <option value="featured">Featured / Best Sellers</option>
                  <option value="name-asc">Name (A - Z)</option>
                  <option value="name-desc">Name (Z - A)</option>
                  <option value="price-asc">Price (Low to High)</option>
                  <option value="price-desc">Price (High to Low)</option>
                  <option value="category">Category</option>
                </select>
              </div>

              {/* View Mode Toggle */}
              <div className="view-mode-toggle">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                  title="Grid View"
                >
                  <LayoutGrid size={16} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                  title="List View"
                >
                  <List size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Product Cards Container */}
        {filteredProducts.length > 0 ? (
          <div className={`products-grid ${viewMode === 'list' ? 'list-view' : ''}`}>
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">🔍</div>
            <h3>No matching products found</h3>
            <p>We couldn't find items matching your search criteria. Try removing some filters or search for another craft term.</p>
            <button onClick={handleResetFilters} className="btn btn-outline">
              Reset All Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
