import React, { createContext, useContext, useState, useEffect } from 'react';
import { FUSION_CRAFT_PRODUCTS, FUSION_CRAFT_CONFIG, resolveProductPriceUnit, getPriceUnitLabel } from '../data/products';
import confetti from 'canvas-confetti';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Theme state
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('fusion_craft_theme') || 'light';
  });

  // Inquiry Cart / Wishlist State (sync price & priceUnit with catalog on load)
  const [inquiryItems, setInquiryItems] = useState(() => {
    try {
      const saved = localStorage.getItem('fusion_craft_inquiry_react');
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed)) return [];
      return parsed.map(item => {
        const catalogProd = FUSION_CRAFT_PRODUCTS.find(p => p.id === item.id);
        if (!catalogProd) return item;
        const matchedVariant = item.selectedColor && Array.isArray(catalogProd.colorVariants)
          ? catalogProd.colorVariants.find(v => v.name === item.selectedColor || v.color === item.selectedColor)
          : null;
        const resolvedPrice = (matchedVariant && typeof matchedVariant.price === 'number' && matchedVariant.price > 0)
          ? matchedVariant.price
          : (typeof catalogProd.price === 'number' ? catalogProd.price : (item.price || 0));
        return {
          ...item,
          price: resolvedPrice,
          priceUnit: resolveProductPriceUnit(catalogProd, matchedVariant)
        };
      });
    } catch {
      return [];
    }
  });

  // Filter & Search State
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMaterial, setSelectedMaterial] = useState('All Materials');
  const [sortBy, setSortBy] = useState('featured');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [targetWhatsAppLine, setTargetWhatsAppLine] = useState(FUSION_CRAFT_CONFIG.phone1);

  // Modals & Drawers
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedProductModal, setSelectedProductModal] = useState(null);
  const [roomVisualizerProduct, setRoomVisualizerProduct] = useState(null);
  const [isBannerModalOpen, setIsBannerModalOpen] = useState(false);

  // Toasts
  const [toasts, setToasts] = useState([]);

  // Persist Theme
  useEffect(() => {
    localStorage.setItem('fusion_craft_theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Persist Inquiry Cart
  useEffect(() => {
    localStorage.setItem('fusion_craft_inquiry_react', JSON.stringify(inquiryItems));
  }, [inquiryItems]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
    addToast(theme === 'light' ? '🌙 Royal Henna Night Mode enabled' : '☀️ Warm Linen Day Mode enabled');
  };

  const addToast = (message, type = 'info') => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3200);
  };

  const addToInquiry = (product, quantity = 1, customNote = '') => {
    const resolvedUnit = resolveProductPriceUnit(product);
    const resolvedPrice = typeof product.price === 'number' ? product.price : (product.estimatedPrice || 0);
    setInquiryItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        addToast(`Updated quantity for "${product.name}" in your inquiry list!`);
        return prev.map(item =>
          item.id === product.id
            ? {
                ...item,
                price: resolvedPrice,
                priceUnit: resolvedUnit,
                selectedColor: product.selectedColor || item.selectedColor,
                image: product.image || item.image,
                quantity: item.quantity + quantity,
                customNote: customNote || item.customNote
              }
            : item
        );
      } else {
        addToast(`Added "${product.name}" to your inquiry list!`);
        return [
          ...prev,
          {
            id: product.id,
            name: product.name,
            category: product.category,
            subcategory: product.subcategory,
            image: product.image,
            size: product.size,
            material: product.material,
            price: resolvedPrice,
            priceUnit: resolvedUnit,
            selectedColor: product.selectedColor,
            quantity,
            customNote
          }
        ];
      }
    });
  };

  const removeFromInquiry = (productId) => {
    setInquiryItems(prev => prev.filter(item => item.id !== productId));
    addToast('Item removed from inquiry list.');
  };

  const updateInquiryQuantity = (productId, delta) => {
    setInquiryItems(prev =>
      prev.map(item => {
        if (item.id === productId) {
          const newQty = Math.max(1, item.quantity + delta);
          return { ...item, quantity: newQty };
        }
        return item;
      })
    );
  };

  const updateInquiryNote = (productId, note) => {
    setInquiryItems(prev =>
      prev.map(item => (item.id === productId ? { ...item, customNote: note } : item))
    );
  };

  const clearInquiry = () => {
    setInquiryItems([]);
    addToast('Inquiry list cleared.');
  };

  // WhatsApp Message Builders
  const sendSingleWhatsApp = (product, line = targetWhatsAppLine) => {
    const rawPrice = typeof product.price === 'number' ? product.price : (product.estimatedPrice || 0);
    const unitLabel = getPriceUnitLabel(resolveProductPriceUnit(product));
    const priceDisplay = rawPrice > 0
      ? `₹${rawPrice.toLocaleString('en-IN')} ${unitLabel}`
      : 'Price on Request';

    const text =
`Namaste The Fusion Craft! 🙏
I am inquiring about this handcrafted product:
• Product Name: ${product.name}
• Product ID: ${product.id}
• Current Price: ${priceDisplay}
• Category: ${product.category}${product.subcategory ? ` - ${product.subcategory}` : ''}
${product.selectedColor ? `• Finish / Colour: ${product.selectedColor}\n` : ''}• Dimensions / Size: ${product.size || 'Standard Size'}
• Primary Material: ${product.material}

Please share the product availability, final pricing, customization options, and delivery timeline. Thank you!`;

    window.open(`https://wa.me/91${line}?text=${encodeURIComponent(text)}`, '_blank');
  };

  const sendBulkWhatsApp = (line = targetWhatsAppLine) => {
    if (inquiryItems.length === 0) return;

    // Trigger celebration confetti
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#2B231D', '#C69736', '#25D366', '#E2C168']
      });
    } catch {}

    const itemsSummary = inquiryItems.map((item, index) => {
      const rawPrice = typeof item.price === 'number' ? item.price : (item.estimatedPrice || 0);
      const unitLabel = getPriceUnitLabel(resolveProductPriceUnit(item));
      const priceStr = rawPrice > 0 ? `₹${rawPrice.toLocaleString('en-IN')} ${unitLabel}` : 'Price on Request';
      let lineStr = `${index + 1}. ${item.name} (ID: ${item.id}) | Price: ${priceStr} | Qty: ${item.quantity} | Size: ${item.size || 'Standard'}`;
      if (item.selectedColor) {
        lineStr += ` | Finish: ${item.selectedColor}`;
      }
      if (item.customNote && item.customNote.trim()) {
        lineStr += `\n   Note: "${item.customNote.trim()}"`;
      }
      return lineStr;
    }).join('\n\n');

    const totalUnits = inquiryItems.reduce((acc, curr) => acc + curr.quantity, 0);

    const text =
`Namaste The Fusion Craft! 🙏

I am interested in the following handcrafted products:

${itemsSummary}

• Store Reference: Sarvaria Market, Vishwas Nagar, Shahdara, Delhi-110032

Please confirm product availability and share any relevant details regarding pricing, customization options, and delivery. Thank you!`;

    window.open(`https://wa.me/91${line}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        inquiryItems,
        addToInquiry,
        removeFromInquiry,
        updateInquiryQuantity,
        updateInquiryNote,
        clearInquiry,
        activeCategory,
        setActiveCategory,
        searchQuery,
        setSearchQuery,
        selectedMaterial,
        setSelectedMaterial,
        sortBy,
        setSortBy,
        inStockOnly,
        setInStockOnly,
        targetWhatsAppLine,
        setTargetWhatsAppLine,
        isDrawerOpen,
        setIsDrawerOpen,
        selectedProductModal,
        setSelectedProductModal,
        roomVisualizerProduct,
        setRoomVisualizerProduct,
        isBannerModalOpen,
        setIsBannerModalOpen,
        toasts,
        addToast,
        sendSingleWhatsApp,
        sendBulkWhatsApp
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
