import { useState } from 'react';
import { useCart } from '../context/CartContext';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [added, setAdded] = useState(false);
  const { dispatch } = useCart();

  const handleOrder = () => {
    dispatch({ type: 'ADD_ITEM', productId: product.id });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="product-card">
      {product.badge && (
        <span className="product-card__badge" style={{ background: product.color }}>
          {product.badge}
        </span>
      )}

      <div className="product-card__emoji-wrap" style={{ background: `${product.color}22` }}>
        <span className="product-card__emoji">{product.emoji}</span>
      </div>

      <h3 className="product-card__name">{product.name}</h3>
      <p className="product-card__name-en">{product.nameEn}</p>

      <p className="product-card__desc">{product.description}</p>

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
