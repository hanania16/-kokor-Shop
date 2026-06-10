import { createContext, useContext, useReducer, type ReactNode } from 'react';
import type { CartState, CartAction } from '../types';

const initialState: CartState = { items: [] };

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.items.find(i => i.productId === action.productId);
      if (existing) {
        return {
          items: state.items.map(i =>
            i.productId === action.productId
              ? { ...i, quantity: i.quantity + 1 }
              : i
          ),
        };
      }
      return { items: [...state.items, { productId: action.productId, quantity: 1 }] };
    }
    case 'DECREASE_ITEM': {
      const existing = state.items.find(i => i.productId === action.productId);
      if (existing && existing.quantity <= 1) {
        return { items: state.items.filter(i => i.productId !== action.productId) };
      }
      return {
        items: state.items.map(i =>
          i.productId === action.productId
            ? { ...i, quantity: i.quantity - 1 }
            : i
        ),
      };
    }
    case 'REMOVE_ITEM':
      return { items: state.items.filter(i => i.productId !== action.productId) };
    case 'CLEAR_CART':
      return initialState;
    default:
      return state;
  }
}

interface CartContextValue {
  state: CartState;
  dispatch: React.Dispatch<CartAction>;
  totalItems: number;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  const totalItems = state.items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider value={{ state, dispatch, totalItems }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
