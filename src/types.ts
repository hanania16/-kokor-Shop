export interface ShopInfo {
  name: string;
  nameEn: string;
  tagline: string;
  address: string;
  phone: string;
  email: string;
  social: {
    instagram: string;
    facebook: string;
    tiktok: string;
  };
}

export interface Product {
  id: number;
  name: string;
  nameEn: string;
  description: string;
  price: string;
  badge: string;
  emoji: string;
  color: string;
}

export interface Testimonial {
  id: number;
  name: string;
  location: string;
  text: string;
  stars: number;
  initial: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface CartItem {
  productId: number;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
}

export type CartAction =
  | { type: 'ADD_ITEM'; productId: number }
  | { type: 'DECREASE_ITEM'; productId: number }
  | { type: 'REMOVE_ITEM'; productId: number }
  | { type: 'CLEAR_CART' };
