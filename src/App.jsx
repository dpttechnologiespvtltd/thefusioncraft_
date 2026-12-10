import React from 'react';
import { useApp } from './context/AppContext';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CategoriesShowcase } from './components/CategoriesShowcase';
import { Catalog } from './components/Catalog';
import { WholesaleCalculator } from './components/WholesaleCalculator';
import { AboutSection } from './components/AboutSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ProductModal } from './components/ProductModal';
import { RoomVisualizerModal } from './components/RoomVisualizerModal';
import { BannerModal } from './components/BannerModal';
import { InquiryDrawer } from './components/InquiryDrawer';

export const App = () => {
  const { toasts } = useApp();

  return (
    <div className="app-root">
      {/* Main Navigation matching luxury editorial design */}
      <Navbar />

      {/* Main Content Sections */}
      <main>
        <Hero />
        <CategoriesShowcase />
        <Catalog />
        <WholesaleCalculator />
        <AboutSection />
        <ReviewsSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Drawers & Modals */}
      <FloatingWhatsApp />
      <InquiryDrawer />
      <ProductModal />
      <RoomVisualizerModal />
      <BannerModal />

      {/* Toast Notifications */}
      <div className="toast-container" aria-live="polite">
        {toasts.map(toast => (
          <div key={toast.id} className="toast">
            <span>✨</span>
            <span>{toast.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
