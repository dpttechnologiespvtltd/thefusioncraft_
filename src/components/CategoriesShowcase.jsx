import React from 'react';
import { useApp } from '../context/AppContext';
import { ArrowUpRight } from 'lucide-react';

const CURATED_COLLECTIONS = [
  {
    id: 'Showpieces & Sculptures',
    title: 'Showpieces & Sculptures',
    subtitle: 'Spiritual Idols, Abstract & Metal Art',
    count: '29 Designs',
    image: 'assets/products/showpieces/fc_001_abstract_face_sculpture_set.jpg'
  },
  {
    id: 'Furniture & Seating',
    title: 'Furniture & Seating',
    subtitle: 'Bamboo Mudda Chairs, Stools & Tables',
    count: '21 Designs',
    image: 'assets/products/furniture/fc_018_handwoven_bamboo_mudda_chair.jpg'
  },
  {
    id: 'Functional Decor & Organizers',
    title: 'Functional Decor & Organizers',
    subtitle: 'Key Rails, Pen Caddies & Pooja Stands',
    count: '18 Designs',
    image: 'assets/products/decor-organizers/fc_007_handcrafted_metal_bird_key_holder.jpg'
  },
  {
    id: 'Clocks & Timepieces',
    title: 'Clocks & Timepieces',
    subtitle: 'Maritime Swivel, Brass & Marble Clocks',
    count: '14 Designs',
    image: 'assets/products/clocks/fc_047_decorative_victoria_london_pedestal.jpg'
  },
  {
    id: 'Lighting & Lamps',
    title: 'Lighting & Lamps',
    subtitle: 'Handwoven Cane Pendants & Bubble Lamps',
    count: '8 Designs',
    image: 'assets/products/lighting/fc_014_handwoven_bamboo_hanging_lamp.jpg'
  },
  {
    id: 'Wall Decor & Art',
    title: 'Wall Decor & Art',
    subtitle: 'Embossed Metal Krishna & Ganesha Panels',
    count: '2 Designs',
    image: 'assets/products/wall-decor/fc_081_krishna_face_wall_hanging_with_flut.jpg'
  }
];

export const CategoriesShowcase = () => {
  const { setActiveCategory } = useApp();

  const handleSelectCategory = (catId) => {
    setActiveCategory(catId);
    const catalogEl = document.getElementById('catalog');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="categories-showcase-section" id="categories">
      <div className="container" id="gallery">
        <div className="showcase-header-row">
          <div>
            <span className="section-subtitle">CURATED ARTISAN COLLECTIONS</span>
            <h2 className="section-title">Explore by Craft &amp; Form</h2>
          </div>
          <a href="#catalog" className="showcase-view-all">
            <span>View Full Repertory (92)</span>
            <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="collections-mosaic-grid">
          {CURATED_COLLECTIONS.map((col) => (
            <button
              key={col.id}
              type="button"
              onClick={() => handleSelectCategory(col.id)}
              className="collection-tile"
            >
              <div className="collection-tile-media">
                <img
                  src={col.image}
                  alt={col.title}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="collection-tile-body">
                <span className="collection-tile-count">{col.count}</span>
                <h3>{col.title}</h3>
                <p>{col.subtitle}</p>
              </div>
              <span className="collection-tile-arrow" aria-hidden="true">
                <ArrowUpRight size={16} />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
