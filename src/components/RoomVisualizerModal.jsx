import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, MessageCircle, Compass, Sparkles, Check } from 'lucide-react';
import { FUSION_CRAFT_CONFIG } from '../data/products';

export const RoomVisualizerModal = () => {
  const { roomVisualizerProduct, setRoomVisualizerProduct, targetWhatsAppLine } = useApp();
  const [selectedRoom, setSelectedRoom] = useState('living');
  const [scale, setScale] = useState(1);

  if (!roomVisualizerProduct) return null;

  const roomScenes = [
    {
      id: 'living',
      name: 'Modern Living Room',
      icon: '🛋️',
      bgColor: 'linear-gradient(135deg, #EAE5DE 0%, #D8CFBE 100%)',
      desc: 'See how natural Sarkanda reeds & cane warm up neutral modern contemporary interiors.'
    },
    {
      id: 'cafe',
      name: 'Boho Veranda / Cafe',
      icon: '☕',
      bgColor: 'linear-gradient(135deg, #D4E2D4 0%, #B8CBB8 100%)',
      desc: 'Ideal setting for rustic cafe seating, garden patios, and sunlit morning verandas.'
    },
    {
      id: 'pooja',
      name: 'Traditional Mandir Nook',
      icon: '🪔',
      bgColor: 'linear-gradient(135deg, #F5D5AE 0%, #E6B57E 100%)',
      desc: 'Perfect backdrop for spiritual brass/wrought iron idols, Krishna wall plaques & golden diyas.'
    },
    {
      id: 'desk',
      name: 'Executive Work Desk',
      icon: '🏢',
      bgColor: 'linear-gradient(135deg, #C7C9CB 0%, #A3A7AA 100%)',
      desc: 'Styling for executive mahogany desks, vintage motorcycle pen caddies & handcrafted stationery.'
    }
  ];

  const currentScene = roomScenes.find(r => r.id === selectedRoom) || roomScenes[0];

  const handleSendRoomWhatsApp = () => {
    const text =
`Namaste The Fusion Craft! 🙏
I was using the Room Visualizer on your website and loved this piece for my ${currentScene.name}:

• Product: ${roomVisualizerProduct.name} (ID: #${roomVisualizerProduct.id})
• Category: ${roomVisualizerProduct.category}
• Space Setting: ${currentScene.name}
• Material: ${roomVisualizerProduct.material}

Please share pricing, dimensions, and advice on pairing this with my space. Thank you!`;

    window.open(`https://wa.me/91${targetWhatsAppLine}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="modal-backdrop open" onClick={() => setRoomVisualizerProduct(null)}>
      <div className="modal-card visualizer-modal-card" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button
          onClick={() => setRoomVisualizerProduct(null)}
          className="modal-close-btn"
          aria-label="Close Room Visualizer"
        >
          <X size={20} />
        </button>

        {/* Header */}
        <div className="visualizer-header">
          <div className="visualizer-title-group">
            <Compass className="text-gold" size={24} />
            <div>
              <h3>Interactive Room Visualizer</h3>
              <p>Preview <strong>{roomVisualizerProduct.name}</strong> styled in different room environments</p>
            </div>
          </div>
        </div>

        {/* Visualizer Canvas Area */}
        <div
          className="visualizer-canvas"
          style={{ background: currentScene.bgColor }}
        >
          {/* Room Environment Lighting / Floor Indicator */}
          <div className="room-wall-panel"></div>
          <div className="room-floor-panel"></div>

          {/* Product Cutout Mockup */}
          <div
            className="room-placed-product"
            style={{ transform: `scale(${scale})` }}
          >
            <img
              src={roomVisualizerProduct.image}
              alt={roomVisualizerProduct.name}
              className="placed-item-img"
            />
            <div className="placed-shadow"></div>
          </div>

          {/* Room Tag Indicator */}
          <div className="visualizer-scene-tag">
            <span>{currentScene.icon}</span>
            <span>{currentScene.name}</span>
          </div>
        </div>

        {/* Scene Switcher & Controls */}
        <div className="visualizer-controls-bar">
          <div className="scene-selector-pills">
            {roomScenes.map(scene => (
              <button
                key={scene.id}
                onClick={() => setSelectedRoom(scene.id)}
                className={`scene-pill ${selectedRoom === scene.id ? 'active' : ''}`}
              >
                <span>{scene.icon}</span>
                <span>{scene.name}</span>
              </button>
            ))}
          </div>

          <div className="scale-slider-wrap">
            <span className="scale-label">Scale:</span>
            <input
              type="range"
              min="0.7"
              max="1.3"
              step="0.05"
              value={scale}
              onChange={(e) => setScale(Number(e.target.value))}
              className="scale-range"
            />
          </div>
        </div>

        {/* Footer Actions */}
        <div className="visualizer-footer">
          <div className="visualizer-footer-info">
            <Sparkles size={16} className="text-gold" />
            <span>{currentScene.desc}</span>
          </div>
          <button
            onClick={handleSendRoomWhatsApp}
            className="btn btn-wa-luxury"
          >
            <MessageCircle size={18} />
            <span>Order for My Space on WhatsApp</span>
          </button>
        </div>
      </div>
    </div>
  );
};
