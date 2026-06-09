// ─── ProductCard.jsx ───────────────────────────────────────────
// Reusable card for a single Kokor product.
// Props: product { id, name, nameEn, description, price, badge, emoji, color }
import { useState } from 'react';

export default function ProductCard({ product }) {
  // State: track if this card is in the cart (simple toggle demo)
  const [added, setAdded] = useState(false);

  const handleOrder = () => {
    setAdded(true);
    // Reset after 2 seconds to allow re-ordering
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="product-card">
      {/* Badge */}
      {product.badge && (
        <span className="product-card__badge" style={{ background: product.color }}>
          {product.badge}
        </span>
      )}

      {/* Product emoji illustration */}
      <div className="product-card__emoji-wrap" style={{ background: `${product.color}22` }}>
        <span className="product-card__emoji">{product.emoji}</span>
      </div>

      {/* Product name */}
      <h3 className="product-card__name">{product.name}</h3>
      <p className="product-card__name-en">{product.nameEn}</p>

      {/* Description */}
      <p className="product-card__desc">{product.description}</p>

      {/* Price + CTA */}
      <div className="product-card__footer">
        <span className="product-card__price">{product.price}</span>
        <button
          className={`btn btn--sm ${added ? 'btn--success' : 'btn--primary'}`}
          onClick={handleOrder}
        >
          {added ? '✓ Added!' : 'Order'}
        </button>
      </div>
    </div>
  );
}