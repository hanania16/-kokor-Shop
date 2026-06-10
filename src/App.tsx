import { useEffect } from 'react';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import Counter from './components/Counter';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import type { ShopInfo, Product, Testimonial, NavLink } from './types';

const SHOP_INFO: ShopInfo = {
  name: 'ቆቆር ቤት',
  nameEn: 'Kokor House',
  tagline: 'Addis Ababa\'s Finest Traditional Spiced Bread',
  address: 'Bole Sub-City, Woreda 03, Addis Ababa, Ethiopia',
  phone: '+251 91 234 5678',
  email: 'hello@kokorhouse.et',
  social: {
    instagram: '#',
    facebook: '#',
    tiktok: '#',
  },
};

const NAV_LINKS: NavLink[] = [
  { label: 'Home',         href: '#home' },
  { label: 'About',        href: '#about' },
  { label: 'Products',     href: '#products' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact',      href: '#contact' },
];

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Classic ቆቆር',
    nameEn: 'Classic Kokor',
    description: 'Our signature recipe — a dense, spiced bread infused with niter kibbeh and a warming blend of berebere spices.',
    price: '35 ETB',
    badge: 'Best Seller',
    emoji: '🍞',
    color: '#C8742A',
  },
  {
    id: 2,
    name: 'የቤት ቆቆር',
    nameEn: 'Home-Style Kokor',
    description: 'Slow-baked in a clay oven just like grandmother made — soft inside, golden-brown crust, dusted with toasted sesame.',
    price: '40 ETB',
    badge: 'Traditional',
    emoji: '🏺',
    color: '#8B4513',
  },
  {
    id: 3,
    name: 'ቅመም ቆቆር',
    nameEn: 'Spiced Kokor',
    description: 'For bold palates: loaded with korarima, cloves, and extra mitmita. A fiery twist on the classic.',
    price: '45 ETB',
    badge: 'Spicy 🌶',
    emoji: '🌶️',
    color: '#A0522D',
  },
  {
    id: 4,
    name: 'ጣፋጭ ቆቆር',
    nameEn: 'Sweet Kokor',
    description: 'A sweeter variation made with honey from Tigray highlands and a touch of cinnamon — perfect for morning coffee.',
    price: '50 ETB',
    badge: 'New',
    emoji: '🍯',
    color: '#E8A84C',
  },
];

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'Hana Tesfaye',
    location: 'Bole, Addis Ababa',
    text: 'Every weekend I walk 20 minutes just to get the Classic Kokor. The aroma alone is worth the trip.',
    stars: 5,
    initial: 'H',
  },
  {
    id: 2,
    name: 'Dawit Bekele',
    location: 'Kazanchis, Addis Ababa',
    text: 'I brought the Spiced Kokor to a family gathering and it vanished in minutes. My mother asked for the shop address immediately!',
    stars: 5,
    initial: 'D',
  },
  {
    id: 3,
    name: 'Sara Alemu',
    location: 'CMC, Addis Ababa',
    text: 'The Sweet Kokor with a macchiato is a heavenly combination. Pure Addis comfort in every bite.',
    stars: 5,
    initial: 'S',
  },
];

export default function App() {
  useEffect(() => {
    document.title = `${SHOP_INFO.nameEn} — ${SHOP_INFO.tagline}`;
  }, []);

  return (
    <CartProvider>
      <div className="app">
        <Navbar shopName={SHOP_INFO.name} shopNameEn={SHOP_INFO.nameEn} navLinks={NAV_LINKS} />
        <Hero name={SHOP_INFO.name} nameEn={SHOP_INFO.nameEn} tagline={SHOP_INFO.tagline} />
        <About shopName={SHOP_INFO.nameEn} />
        <Products products={PRODUCTS} />
        <Counter />
        <Testimonials testimonials={TESTIMONIALS} />
        <Footer shopInfo={SHOP_INFO} />
      </div>
    </CartProvider>
  );
}
