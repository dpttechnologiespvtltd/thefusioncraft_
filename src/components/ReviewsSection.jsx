import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { MessageSquarePlus } from 'lucide-react';

const REVIEW_CATEGORIES = [
  'Furniture & Seating',
  'Showpieces & Sculptures',
  'Clocks & Timepieces',
  'Lighting & Lamps',
  'Functional Decor & Organizers',
  'Wall Decor & Art'
];

export const ReviewsSection = () => {
  const { addToast } = useApp();
  const [activeTab, setActiveTab] = useState('all');
  const [showAddReview, setShowAddReview] = useState(false);
  const [newReview, setNewReview] = useState({
    name: '',
    city: '',
    rating: 5,
    comment: '',
    category: 'Furniture & Seating',
    productName: ''
  });

  const initialReviews = [
    {
      id: 1,
      name: 'Rajesh Sharma',
      city: 'Delhi NCR',
      rating: 5,
      category: 'Furniture & Seating',
      productName: 'Handwoven Bamboo Mudda Chair (Standard)',
      date: '2 weeks ago',
      comment:
        'Picked up two Handwoven Bamboo Mudda Chairs for our balcony. Seating is comfortable, the red and yellow rope weave is tight, and the tyre base feels sturdy on tile flooring.'
    },
    {
      id: 2,
      name: 'Neha Deshmukh',
      city: 'Delhi',
      rating: 5,
      category: 'Showpieces & Sculptures',
      productName: 'Crystal Stone Money Tree with Lord Ganesha',
      date: '1 month ago',
      comment:
        'Ordered the Crystal Stone Money Tree with Lord Ganesha for a housewarming gift. You can spread out the wire branches by hand and the Ganesha base detailing sits nicely on a side table.'
    },
    {
      id: 3,
      name: 'Sandeep Verma',
      city: 'Noida, Uttar Pradesh',
      rating: 4,
      category: 'Clocks & Timepieces',
      productName: 'Decorative Victoria London Pedestal Table Clock',
      date: '3 weeks ago',
      comment:
        'Bought the Decorative Victoria London Pedestal Table Clock for a study desk. Brass finish has a clean antique tone and keeps accurate time. Shipping to Bengaluru took one extra day, well packed.'
    }
  ];

  const [reviews, setReviews] = useState(initialReviews);

  const filteredReviews = activeTab === 'all'
    ? reviews
    : reviews.filter(r => r.category.toLowerCase() === activeTab.toLowerCase());

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!newReview.name || !newReview.comment) return;

    setReviews(prev => [
      {
        id: Date.now(),
        ...newReview,
        productName: newReview.productName.trim() || newReview.category,
        date: 'Just now'
      },
      ...prev
    ]);

    addToast('Thank you! Your review has been published.');
    setShowAddReview(false);
    setNewReview({
      name: '',
      city: '',
      rating: 5,
      comment: '',
      category: 'Furniture & Seating',
      productName: ''
    });
  };

  const tabOptions = [
    { id: 'all', label: 'All Reviews' },
    { id: 'Furniture & Seating', label: 'Furniture' },
    { id: 'Showpieces & Sculptures', label: 'Showpieces' },
    { id: 'Clocks & Timepieces', label: 'Clocks' }
  ];

  return (
    <section className="reviews-section">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-subtitle">CUSTOMER FEEDBACK</span>
          <h2 className="section-title">What Customers Say</h2>
          <div className="ornament-divider">
            <span>❖</span>
          </div>
        </div>

        {/* Category Tabs & Add Review Trigger */}
        <div className="reviews-controls-bar">
          <div className="review-filter-tabs">
            {tabOptions.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`review-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => setShowAddReview(prev => !prev)}
            className="btn btn-outline btn-sm"
          >
            <MessageSquarePlus size={15} />
            <span>{showAddReview ? 'Close Form' : 'Write a Review'}</span>
          </button>
        </div>

        {/* Submit Review Form */}
        {showAddReview && (
          <form onSubmit={handleReviewSubmit} className="add-review-card">
            <h4>Share Your Experience with The Fusion Craft</h4>
            <div className="form-row">
              <input
                type="text"
                required
                placeholder="Your Name *"
                value={newReview.name}
                onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
              />
              <input
                type="text"
                placeholder="City / State *"
                required
                value={newReview.city}
                onChange={(e) => setNewReview({ ...newReview, city: e.target.value })}
              />
            </div>
            <div className="form-row">
              <select
                value={newReview.category}
                onChange={(e) => setNewReview({ ...newReview, category: e.target.value })}
              >
                {REVIEW_CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>

              <select
                value={newReview.rating}
                onChange={(e) => setNewReview({ ...newReview, rating: Number(e.target.value) })}
              >
                <option value="5">★★★★★ (5 Stars)</option>
                <option value="4">★★★★☆ (4 Stars)</option>
                <option value="3">★★★☆☆ (3 Stars)</option>
              </select>
            </div>
            <input
              type="text"
              placeholder="Product Name (Optional)"
              value={newReview.productName}
              onChange={(e) => setNewReview({ ...newReview, productName: e.target.value })}
            />
            <textarea
              required
              rows="3"
              placeholder="Share your feedback on product quality, finish, or packaging..."
              value={newReview.comment}
              onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
            ></textarea>
            <button type="submit" className="btn btn-primary btn-sm">
              Publish Review
            </button>
          </form>
        )}

        {/* Reviews Grid */}
        <div className="reviews-grid">
          {filteredReviews.map(r => (
            <div key={r.id} className="review-card">
              <div className="review-card-header">
                <div className="stars">
                  {'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}
                </div>
                <span className="review-date">{r.date}</span>
              </div>
              <p className="review-quote">"{r.comment}"</p>
              <div className="reviewer-meta">
                <div className="reviewer-avatar">
                  {r.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <strong>{r.name}</strong>
                  <small>{r.city} • {r.productName}</small>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
