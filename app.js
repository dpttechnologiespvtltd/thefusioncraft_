/**
 * The Fusion Craft (द फ्यूजन क्राफ्ट) - Main Application Script
 * Features: Catalog Filtering, Search, WhatsApp Inquiries, Inquiry Drawer, Modals
 */

document.addEventListener('DOMContentLoaded', () => {
  // Global State
  const state = {
    products: window.FUSION_CRAFT_PRODUCTS || [],
    categories: window.FUSION_CRAFT_CATEGORIES || [],
    config: window.FUSION_CRAFT_CONFIG || {
      phone1: '9625410105',
      phone2: '9625210105'
    },
    activeCategory: 'all',
    searchQuery: '',
    sortBy: 'featured',
    inquiryList: loadInquiryList()
  };

  // DOM Elements
  const productsGrid = document.getElementById('productsGrid');
  const resultsCount = document.getElementById('resultsCount');
  const emptyState = document.getElementById('emptyState');
  const categoryFilterPills = document.getElementById('categoryFilterPills');
  const categoryCardsGrid = document.getElementById('categoryCardsGrid');
  const catalogSearchInput = document.getElementById('catalogSearchInput');
  const clearSearchBtn = document.getElementById('clearSearchBtn');
  const catalogSortSelect = document.getElementById('catalogSortSelect');
  const resetFiltersBtn = document.getElementById('resetFiltersBtn');

  // Search Tray
  const searchToggleBtn = document.getElementById('searchToggleBtn');
  const headerSearchTray = document.getElementById('headerSearchTray');
  const headerSearchInput = document.getElementById('headerSearchInput');
  const headerSearchClear = document.getElementById('headerSearchClear');

  // Mobile Menu
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNavPanel = document.getElementById('mobileNavPanel');

  // Inquiry Drawer Elements
  const inquiryDrawerBackdrop = document.getElementById('inquiryDrawerBackdrop');
  const inquiryDrawerOpenBtn = document.getElementById('inquiryDrawerOpenBtn');
  const inquiryDrawerCloseBtn = document.getElementById('inquiryDrawerCloseBtn');
  const drawerCount = document.getElementById('drawerCount');
  const inquiryCountBadge = document.getElementById('inquiryCountBadge');
  const drawerItemsList = document.getElementById('drawerItemsList');
  const drawerEmptyView = document.getElementById('drawerEmptyView');
  const drawerActionsView = document.getElementById('drawerActionsView');
  const drawerTotalItems = document.getElementById('drawerTotalItems');
  const sendBulkInquiryBtn = document.getElementById('sendBulkInquiryBtn');
  const clearDrawerBtn = document.getElementById('clearDrawerBtn');

  // Floating WhatsApp Elements
  const floatingWaBtn = document.getElementById('floatingWaBtn');
  const floatingWaPopup = document.getElementById('floatingWaPopup');
  const floatingWaPopupClose = document.getElementById('floatingWaPopupClose');

  // Modals
  const productModalBackdrop = document.getElementById('productModalBackdrop');
  const productModalCloseBtn = document.getElementById('productModalCloseBtn');
  const productModalBody = document.getElementById('productModalBody');
  const bannerModalTrigger = document.getElementById('bannerModalTrigger');
  const bannerModalBackdrop = document.getElementById('bannerModalBackdrop');
  const bannerModalCloseBtn = document.getElementById('bannerModalCloseBtn');

  // Wholesale Form
  const wholesaleForm = document.getElementById('wholesaleForm');

  // --------------------------------------------------------------------------
  // Initialization
  // --------------------------------------------------------------------------
  function init() {
    renderCategoryPills();
    renderCategoryCards();
    renderProducts();
    updateInquiryUI();
    setupEventListeners();
  }

  // --------------------------------------------------------------------------
  // Category Pills & Category Grid Rendering
  // --------------------------------------------------------------------------
  function renderCategoryPills() {
    if (!categoryFilterPills) return;
    categoryFilterPills.innerHTML = state.categories.map(cat => {
      const isActive = state.activeCategory === cat.id;
      return `
        <button class="filter-pill ${isActive ? 'active' : ''}" data-category="${cat.id}" role="tab" aria-selected="${isActive}">
          <span>${cat.icon}</span>
          <span>${cat.name}</span>
          <span class="pill-count">${cat.count}</span>
        </button>
      `;
    }).join('');

    // Attach click events
    categoryFilterPills.querySelectorAll('.filter-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        const catId = btn.dataset.category;
        setCategory(catId);
      });
    });
  }

  function renderCategoryCards() {
    if (!categoryCardsGrid) return;
    // Show top 6 distinct categories (skip 'all')
    const displayCats = state.categories.filter(c => c.id !== 'all');

    const catPreviews = {
      'Furniture': 'assets/products_processed/prod_01.jpg',
      'Lighting': 'assets/products_processed/prod_12.jpg',
      'Baskets': 'assets/products_processed/prod_18.jpg',
      'Showpieces': 'assets/products_processed/prod_28.jpg',
      'Wall Hangings': 'assets/products_processed/prod_39.jpg',
      'Desk Decor': 'assets/products_processed/prod_37.jpg'
    };

    const catDescriptions = {
      'Furniture': 'Handcrafted Sarkanda mudda chairs, tables, woven round & square cane stools, and storage racks.',
      'Lighting': 'Bohemian dome lampshades, layered double shades, and ambient hanging pendant basket lights.',
      'Baskets': 'Woven crescent moon baskets, boat shaped trays, and hampers for weddings, pooja & festive gifts.',
      'Showpieces': 'Hand-painted metal Punjabi Sardars, Rajasthani musicians on chowki, golden dandiya & animal art.',
      'Wall Hangings': 'Spiritual Lord Krishna & Lord Ganesha circular medallions, metal musician panels & sparrow key rails.',
      'Desk Decor': 'Cast iron vintage motorcycles, steam locomotives, bicycle stationary caddies & wooden card holders.'
    };

    categoryCardsGrid.innerHTML = displayCats.map(cat => {
      const img = catPreviews[cat.id] || 'assets/products_processed/prod_01.jpg';
      const desc = catDescriptions[cat.id] || 'Explore authentic handcrafted designs.';
      return `
        <div class="category-card" data-category="${cat.id}">
          <div class="category-card-top">
            <div class="category-icon-wrap">${cat.icon}</div>
            <span class="category-count-badge">${cat.count} Handcrafted Items</span>
          </div>
          <h3 class="category-card-title">${cat.name}</h3>
          <p class="category-card-desc">${desc}</p>
          <img src="${img}" alt="${cat.name}" class="category-card-sample-img" loading="lazy">
          <div class="category-card-action">
            <span>Browse Collection</span>
            <span>→</span>
          </div>
        </div>
      `;
    }).join('');

    categoryCardsGrid.querySelectorAll('.category-card').forEach(card => {
      card.addEventListener('click', () => {
        const cat = card.dataset.category;
        setCategory(cat);
        scrollToCatalog();
      });
    });
  }

  function setCategory(catId) {
    state.activeCategory = catId;
    renderCategoryPills();
    renderProducts();
  }

  function scrollToCatalog() {
    const catalog = document.getElementById('catalog');
    if (catalog) {
      catalog.scrollIntoView({ behavior: 'smooth' });
    }
  }

  // --------------------------------------------------------------------------
  // Products Rendering & Filtering
  // --------------------------------------------------------------------------
  function getFilteredProducts() {
    let list = [...state.products];

    // Filter by category
    if (state.activeCategory !== 'all') {
      list = list.filter(p => p.category === state.activeCategory);
    }

    // Filter by search query
    if (state.searchQuery.trim() !== '') {
      const q = state.searchQuery.toLowerCase().trim();
      list = list.filter(p => {
        return (
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.subcategory.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          (p.size && p.size.toLowerCase().includes(q))
        );
      });
    }

    // Sort products
    switch (state.sortBy) {
      case 'name-asc':
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        list.sort((a, b) => b.name.localeCompare(a.name));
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
  }

  function renderProducts() {
    if (!productsGrid) return;
    const items = getFilteredProducts();

    if (resultsCount) {
      resultsCount.innerHTML = `Showing <strong>${items.length}</strong> of 50 handcrafted items`;
    }

    if (items.length === 0) {
      productsGrid.innerHTML = '';
      if (emptyState) emptyState.classList.remove('hidden');
      return;
    }

    if (emptyState) emptyState.classList.add('hidden');

    productsGrid.innerHTML = items.map(p => {
      const isSaved = state.inquiryList.some(item => item.id === p.id);
      const waUrl = buildProductWhatsAppUrl(p);

      return `
        <article class="product-card" data-id="${p.id}">
          <div class="product-media-wrap" onclick="window.FusionCraft.openProductModal(${p.id})">
            <img src="${p.image}" alt="${p.name}" class="product-img" loading="lazy">
            <span class="product-badge-tag">${p.badge || 'Handcrafted'}</span>
            <button class="product-quick-wish-btn ${isSaved ? 'saved' : ''}" 
                    title="${isSaved ? 'In Inquiry List' : 'Add to Inquiry List'}" 
                    onclick="event.stopPropagation(); window.FusionCraft.toggleInquiryItem(${p.id});">
              <svg viewBox="0 0 24 24" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
              </svg>
            </button>
          </div>

          <div class="product-card-body">
            <div class="product-category-row">
              <span class="product-cat-name">${p.subcategory || p.category}</span>
              <span class="product-id-tag">#${String(p.id).padStart(2, '0')}</span>
            </div>

            <h3 class="product-title" onclick="window.FusionCraft.openProductModal(${p.id})">${p.name}</h3>

            <div class="product-size-badge">
              <span>📏</span>
              <span>${p.size || 'Standard Size'}</span>
            </div>

            <p class="product-desc">${p.description}</p>

            <div class="product-card-actions">
              <a href="${waUrl}" target="_blank" rel="noopener" class="btn-card-wa" title="Inquire on WhatsApp">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zM12.04 20.16c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 01-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 012.41 5.83c.01 4.54-3.69 8.23-8.22 8.23zm4.52-6.17c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.76-1.85-.2-.49-.4-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.02 2.57c.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.53.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.07-.12-.23-.19-.48-.31z"/>
                </svg>
                <span>WhatsApp Inquiry</span>
              </a>
              <button class="btn-card-details" onclick="window.FusionCraft.openProductModal(${p.id})">
                <span>View Full Details</span>
                <span>→</span>
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  // --------------------------------------------------------------------------
  // WhatsApp Message Builders
  // --------------------------------------------------------------------------
  function buildProductWhatsAppUrl(product, phone = state.config.phone1) {
    const text = 
`Namaste The Fusion Craft! 🙏
I am interested in this handcrafted product:
• Name: ${product.name} (Item #${product.id})
• Category: ${product.category} - ${product.subcategory}
• Size/Model: ${product.size}
• Material: ${product.material}

Please share the wholesale / manufacturing price, minimum order quantity, and delivery availability to my location. Thank you!`;

    return `https://wa.me/91${phone}?text=${encodeURIComponent(text)}`;
  }

  function buildBulkInquiryWhatsAppUrl(phone = state.config.phone1) {
    if (state.inquiryList.length === 0) return '#';

    let itemsText = state.inquiryList.map((item, idx) => {
      const prod = state.products.find(p => p.id === item.id) || item;
      return `${idx + 1}. ${prod.name} (Qty: ${item.quantity || 1}, Size: ${prod.size || 'Std'})`;
    }).join('\n');

    const text =
`Namaste The Fusion Craft! 🙏
I would like to request a wholesale quotation for the following items from your catalog:

${itemsText}

• Store: Sarvaria Market, Vishwas Nagar, Shahdara, Delhi
Please share your best wholesale rates, bulk packaging options, and dispatch timeline. Thank you!`;

    return `https://wa.me/91${phone}?text=${encodeURIComponent(text)}`;
  }

  // --------------------------------------------------------------------------
  // Inquiry List (Cart / Wishlist) Management
  // --------------------------------------------------------------------------
  function loadInquiryList() {
    try {
      const data = localStorage.getItem('fusion_craft_inquiry_list');
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  }

  function saveInquiryList() {
    try {
      localStorage.setItem('fusion_craft_inquiry_list', JSON.stringify(state.inquiryList));
    } catch (e) {}
    updateInquiryUI();
  }

  function toggleInquiryItem(productId) {
    const existingIndex = state.inquiryList.findIndex(item => item.id === productId);
    const product = state.products.find(p => p.id === productId);
    if (!product) return;

    if (existingIndex > -1) {
      state.inquiryList.splice(existingIndex, 1);
      showToast(`Removed "${product.name}" from inquiry list.`);
    } else {
      state.inquiryList.push({
        id: product.id,
        name: product.name,
        category: product.category,
        image: product.image,
        size: product.size,
        quantity: 1
      });
      showToast(`Added "${product.name}" to inquiry list!`);
    }

    saveInquiryList();
    renderProducts();
  }

  function updateQuantity(productId, delta) {
    const item = state.inquiryList.find(i => i.id === productId);
    if (!item) return;

    item.quantity = Math.max(1, (item.quantity || 1) + delta);
    saveInquiryList();
    renderDrawerItems();
  }

  function removeItem(productId) {
    state.inquiryList = state.inquiryList.filter(i => i.id !== productId);
    saveInquiryList();
    renderProducts();
    renderDrawerItems();
    showToast('Item removed from inquiry list.');
  }

  function clearAllInquiries() {
    if (confirm('Are you sure you want to clear your inquiry list?')) {
      state.inquiryList = [];
      saveInquiryList();
      renderProducts();
      renderDrawerItems();
      showToast('Inquiry list cleared.');
    }
  }

  function updateInquiryUI() {
    const count = state.inquiryList.length;
    if (inquiryCountBadge) inquiryCountBadge.textContent = count;
    if (drawerCount) drawerCount.textContent = count;
    if (drawerTotalItems) {
      const totalUnits = state.inquiryList.reduce((acc, curr) => acc + (curr.quantity || 1), 0);
      drawerTotalItems.textContent = `${count} Models (${totalUnits} total units)`;
    }

    renderDrawerItems();
  }

  function renderDrawerItems() {
    if (!drawerItemsList) return;

    if (state.inquiryList.length === 0) {
      drawerItemsList.innerHTML = '';
      if (drawerEmptyView) drawerEmptyView.style.display = 'block';
      if (drawerActionsView) drawerActionsView.style.display = 'none';
      return;
    }

    if (drawerEmptyView) drawerEmptyView.style.display = 'none';
    if (drawerActionsView) drawerActionsView.style.display = 'block';

    drawerItemsList.innerHTML = state.inquiryList.map(item => {
      const prod = state.products.find(p => p.id === item.id) || item;
      return `
        <div class="drawer-item-card" data-id="${item.id}">
          <img src="${prod.image}" alt="${prod.name}" class="drawer-item-img">
          <div class="drawer-item-info">
            <span class="drawer-item-cat">${prod.category}</span>
            <h4>${prod.name}</h4>
            <div class="drawer-item-stepper">
              <button class="step-btn" onclick="window.FusionCraft.updateQuantity(${item.id}, -1)">-</button>
              <span class="step-qty">${item.quantity || 1}</span>
              <button class="step-btn" onclick="window.FusionCraft.updateQuantity(${item.id}, 1)">+</button>
            </div>
          </div>
          <button class="drawer-item-remove" onclick="window.FusionCraft.removeItem(${item.id})" title="Remove item">&times;</button>
        </div>
      `;
    }).join('');
  }

  // --------------------------------------------------------------------------
  // Modals & Drawers
  // --------------------------------------------------------------------------
  function openProductModal(productId) {
    const p = state.products.find(item => item.id === productId);
    if (!p || !productModalBody || !productModalBackdrop) return;

    const isSaved = state.inquiryList.some(item => item.id === p.id);
    const waUrl1 = buildProductWhatsAppUrl(p, state.config.phone1);
    const waUrl2 = buildProductWhatsAppUrl(p, state.config.phone2);

    productModalBody.innerHTML = `
      <div class="modal-product-layout">
        <div class="modal-img-wrap">
          <img src="${p.image}" alt="${p.name}" class="modal-img">
        </div>
        <div class="modal-details">
          <span class="modal-category-tag">${p.category} • ${p.subcategory}</span>
          <h2 class="modal-title">${p.name}</h2>
          
          <div class="modal-specs-list">
            <div class="modal-spec-row">
              <span>Catalog Reference:</span>
              <strong>Item #${String(p.id).padStart(2, '0')}</strong>
            </div>
            <div class="modal-spec-row">
              <span>Dimensions / Size:</span>
              <strong>${p.size || 'Standard Size'}</strong>
            </div>
            <div class="modal-spec-row">
              <span>Primary Material:</span>
              <strong>${p.material}</strong>
            </div>
            <div class="modal-spec-row">
              <span>Workshop Origin:</span>
              <strong>${p.origin || 'Shahdara, Delhi'}</strong>
            </div>
            <div class="modal-spec-row">
              <span>Rate Category:</span>
              <strong>Wholesale & Direct Manufacturing</strong>
            </div>
          </div>

          <p class="modal-desc-p">${p.description}</p>

          <div class="modal-actions-group">
            <a href="${waUrl1}" target="_blank" rel="noopener" class="btn btn-wa-luxury">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zM12.04 20.16c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 01-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 012.41 5.83c.01 4.54-3.69 8.23-8.22 8.23zm4.52-6.17c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.76-1.85-.2-.49-.4-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.02 2.57c.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.53.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.07-.12-.23-.19-.48-.31z"/>
              </svg>
              <span>Inquire Price on WhatsApp (Line 1)</span>
            </a>
            <a href="${waUrl2}" target="_blank" rel="noopener" class="btn btn-outline">
              <span>Inquire on WhatsApp (Line 2: 9625210105)</span>
            </a>
            <button class="btn btn-card-details" onclick="window.FusionCraft.toggleInquiryItem(${p.id}); window.FusionCraft.closeProductModal();">
              <span>${isSaved ? '✓ Added in Inquiry List (Click to Remove)' : '+ Add to Multi-Item Inquiry List'}</span>
            </button>
          </div>
        </div>
      </div>
    `;

    productModalBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeProductModal() {
    if (productModalBackdrop) {
      productModalBackdrop.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  function openBannerModal() {
    if (bannerModalBackdrop) {
      bannerModalBackdrop.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeBannerModal() {
    if (bannerModalBackdrop) {
      bannerModalBackdrop.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  function openInquiryDrawer() {
    if (inquiryDrawerBackdrop) {
      inquiryDrawerBackdrop.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeInquiryDrawer() {
    if (inquiryDrawerBackdrop) {
      inquiryDrawerBackdrop.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  // --------------------------------------------------------------------------
  // Toast System
  // --------------------------------------------------------------------------
  function showToast(message) {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span>✨</span><span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(15px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 2800);
  }

  // --------------------------------------------------------------------------
  // Event Listeners
  // --------------------------------------------------------------------------
  function setupEventListeners() {
    // Search Input in Catalog
    if (catalogSearchInput) {
      catalogSearchInput.addEventListener('input', (e) => {
        state.searchQuery = e.target.value;
        if (clearSearchBtn) {
          clearSearchBtn.classList.toggle('visible', state.searchQuery.length > 0);
        }
        renderProducts();
      });
    }

    if (clearSearchBtn) {
      clearSearchBtn.addEventListener('click', () => {
        state.searchQuery = '';
        if (catalogSearchInput) catalogSearchInput.value = '';
        clearSearchBtn.classList.remove('visible');
        renderProducts();
      });
    }

    // Sort Dropdown
    if (catalogSortSelect) {
      catalogSortSelect.addEventListener('change', (e) => {
        state.sortBy = e.target.value;
        renderProducts();
      });
    }

    // Reset Filters Button
    if (resetFiltersBtn) {
      resetFiltersBtn.addEventListener('click', () => {
        state.activeCategory = 'all';
        state.searchQuery = '';
        if (catalogSearchInput) catalogSearchInput.value = '';
        if (headerSearchInput) headerSearchInput.value = '';
        renderCategoryPills();
        renderProducts();
      });
    }

    // Header Search Tray Toggle
    if (searchToggleBtn && headerSearchTray) {
      searchToggleBtn.addEventListener('click', () => {
        headerSearchTray.classList.toggle('open');
        if (headerSearchTray.classList.contains('open') && headerSearchInput) {
          headerSearchInput.focus();
        }
      });
    }

    if (headerSearchInput) {
      headerSearchInput.addEventListener('input', (e) => {
        state.searchQuery = e.target.value;
        if (catalogSearchInput) catalogSearchInput.value = e.target.value;
        renderProducts();
        scrollToCatalog();
      });
    }

    if (headerSearchClear && headerSearchInput) {
      headerSearchClear.addEventListener('click', () => {
        headerSearchInput.value = '';
        state.searchQuery = '';
        if (catalogSearchInput) catalogSearchInput.value = '';
        renderProducts();
      });
    }

    // Mobile Navigation Hamburger
    if (mobileMenuBtn && mobileNavPanel) {
      mobileMenuBtn.addEventListener('click', () => {
        mobileNavPanel.classList.toggle('open');
      });

      // Close mobile nav on link click
      mobileNavPanel.querySelectorAll('.mob-link').forEach(link => {
        link.addEventListener('click', () => {
          mobileNavPanel.classList.remove('open');
        });
      });
    }

    // Inquiry Drawer Triggers
    if (inquiryDrawerOpenBtn) inquiryDrawerOpenBtn.addEventListener('click', openInquiryDrawer);
    if (inquiryDrawerCloseBtn) inquiryDrawerCloseBtn.addEventListener('click', closeInquiryDrawer);
    if (inquiryDrawerBackdrop) {
      inquiryDrawerBackdrop.addEventListener('click', (e) => {
        if (e.target === inquiryDrawerBackdrop) closeInquiryDrawer();
      });
    }

    // Send Bulk Inquiry Button
    if (sendBulkInquiryBtn) {
      sendBulkInquiryBtn.addEventListener('click', () => {
        const selectedLine = document.querySelector('input[name="drawerWaLine"]:checked')?.value || state.config.phone1;
        const url = buildBulkInquiryWhatsAppUrl(selectedLine);
        window.open(url, '_blank');
      });
    }

    if (clearDrawerBtn) {
      clearDrawerBtn.addEventListener('click', clearAllInquiries);
    }

    // Modals
    if (productModalCloseBtn) productModalCloseBtn.addEventListener('click', closeProductModal);
    if (productModalBackdrop) {
      productModalBackdrop.addEventListener('click', (e) => {
        if (e.target === productModalBackdrop) closeProductModal();
      });
    }

    if (bannerModalTrigger) bannerModalTrigger.addEventListener('click', openBannerModal);
    if (bannerModalCloseBtn) bannerModalCloseBtn.addEventListener('click', closeBannerModal);
    if (bannerModalBackdrop) {
      bannerModalBackdrop.addEventListener('click', (e) => {
        if (e.target === bannerModalBackdrop) closeBannerModal();
      });
    }

    // Floating WhatsApp Popup
    if (floatingWaBtn && floatingWaPopup) {
      floatingWaBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        floatingWaPopup.classList.toggle('open');
      });
    }

    if (floatingWaPopupClose && floatingWaPopup) {
      floatingWaPopupClose.addEventListener('click', () => {
        floatingWaPopup.classList.remove('open');
      });
    }

    document.addEventListener('click', (e) => {
      if (floatingWaPopup && !floatingWaPopup.contains(e.target) && e.target !== floatingWaBtn) {
        floatingWaPopup.classList.remove('open');
      }
    });

    // Wholesale Inquiry Form
    if (wholesaleForm) {
      wholesaleForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('wsName')?.value || '';
        const phone = document.getElementById('wsPhone')?.value || '';
        const city = document.getElementById('wsCity')?.value || '';
        const category = document.getElementById('wsCategory')?.value || '';
        const qty = document.getElementById('wsQuantity')?.value || 'Not specified';
        const notes = document.getElementById('wsNotes')?.value || 'None';

        const text =
`Namaste The Fusion Craft! 🙏
I would like to request a wholesale quotation for bulk supply:

• Name / Business: ${name}
• Contact / WhatsApp: ${phone}
• Delivery Location: ${city}
• Category of Interest: ${category}
• Approximate Quantity: ${qty}
• Specific Requirements: ${notes}

Store Reference: Sarvaria Market, Vishwas Nagar, Shahdara, Delhi
Please share your catalog and wholesale pricing list. Thank you!`;

        const waUrl = `https://wa.me/91${state.config.phone1}?text=${encodeURIComponent(text)}`;
        window.open(waUrl, '_blank');
        showToast('WhatsApp opened with your wholesale inquiry!');
      });
    }

    // Keyboard support (Escape closes modals/drawers)
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeProductModal();
        closeBannerModal();
        closeInquiryDrawer();
        if (floatingWaPopup) floatingWaPopup.classList.remove('open');
      }
    });

    // Footer Category Filter Links
    document.querySelectorAll('.footer-filter-link').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const cat = link.dataset.category;
        if (cat) {
          setCategory(cat);
          scrollToCatalog();
        }
      });
    });
  }

  // Expose Global Helper API for inline onclick handlers
  window.FusionCraft = {
    openProductModal,
    closeProductModal,
    toggleInquiryItem,
    updateQuantity,
    removeItem,
    clearAllInquiries,
    setCategory
  };

  // Run App
  init();
});
