import { useCart } from '../context/CartContext';
import type { Product } from '../types';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  products: Product[];
}

export default function CartDrawer({ open, onClose, products }: CartDrawerProps) {
  const { state, dispatch, totalItems } = useCart();

  const getProduct = (id: number) => products.find(p => p.id === id);

  const totalPrice = state.items.reduce((sum, item) => {
    const p = getProduct(item.productId);
    const price = parseInt(p?.price.replace(/\D/g, ''), 10) || 0;
    return sum + price * item.quantity;
  }, 0);

  return (
    <>
      <div
        className={`cart-overlay ${open ? 'cart-overlay--open' : ''}`}
        onClick={onClose}
      />
      <div className={`cart-drawer ${open ? 'cart-drawer--open' : ''}`}>
        <div className="cart-drawer__header">
          <h2>Your Cart ({totalItems})</h2>
          <button className="cart-drawer__close" onClick={onClose} aria-label="Close cart">
            ✕
          </button>
        </div>

        {state.items.length === 0 ? (
          <div className="cart-drawer__empty">
            <span className="cart-drawer__empty-icon">🛒</span>
            <p>Your cart is empty</p>
            <p className="cart-drawer__empty-hint">Add some Kokor from our menu!</p>
          </div>
        ) : (
          <>
            <ul className="cart-drawer__items">
              {state.items.map(item => {
                const product = getProduct(item.productId);
                if (!product) return null;
                const price = parseInt(product.price.replace(/\D/g, ''), 10) || 0;
                return (
                  <li key={item.productId} className="cart-drawer__item">
                    <span className="cart-drawer__item-emoji">{product.emoji}</span>
                    <div className="cart-drawer__item-info">
                      <span className="cart-drawer__item-name">{product.nameEn}</span>
                      <span className="cart-drawer__item-price">{price} ETB</span>
                    </div>
                    <div className="cart-drawer__item-qty">
                      <button
                        className="cart-drawer__qty-btn"
                        onClick={() => dispatch({ type: 'DECREASE_ITEM', productId: item.productId })}
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span className="cart-drawer__qty-value">{item.quantity}</span>
                      <button
                        className="cart-drawer__qty-btn"
                        onClick={() => dispatch({ type: 'ADD_ITEM', productId: item.productId })}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                    <div className="cart-drawer__item-total">
                      {(price * item.quantity).toLocaleString()} ETB
                    </div>
                    <button
                      className="cart-drawer__remove-btn"
                      onClick={() => dispatch({ type: 'REMOVE_ITEM', productId: item.productId })}
                      aria-label="Remove item"
                    >
                      ✕
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="cart-drawer__footer">
              <div className="cart-drawer__total">
                <span>Total</span>
                <strong>{totalPrice.toLocaleString()} ETB</strong>
              </div>
              <button
                className="btn btn--primary cart-drawer__checkout"
                onClick={() => alert('Proceed to checkout — Thank you!')}
              >
                Checkout
              </button>
              <button
                className="cart-drawer__clear"
                onClick={() => dispatch({ type: 'CLEAR_CART' })}
              >
                Clear Cart
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
