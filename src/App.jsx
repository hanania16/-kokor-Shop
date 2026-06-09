// ─── App.jsx ───────────────────────────────────────────────────
// Root component: assembles all sections and passes shared data via props.
import { useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Products from './components/Products.jsx';
import Counter from './components/Counter.jsx';
import Testimonials from './components/Testimonials.jsx';
import Footer from './components/Footer.jsx';

// ── Shared data (passed as props to child components) ──────────
const SHOP_INFO = {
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

const PRODUCTS = [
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
    description: 'For bold palates: loaded with korarima, cloves, and extra mitmita. A fiery twist on the classic that leaves a warm finish.',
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

const TESTIMONIALS = [
  {
    id: 1,
    name: 'Hana Tesfaye',
    location: 'Bole, Addis Ababa',
    text: 'Every weekend I walk 20 minutes just to get the Classic Kokor. The aroma alone is worth the trip. Nothing else in the city comes close.',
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
    text: 'The Sweet Kokor with a macchiato is a heavenly combination. Pure Addis comfort in every bite. I order a dozen every Sunday.',
    stars: 5,
    initial: 'S',
  },
];

// ── Root App Component ─────────────────────────────────────────
export default function App() {
  // useEffect: dynamically update the browser tab title
  useEffect(() => {
    document.title = `${SHOP_INFO.nameEn} — ${SHOP_INFO.tagline}`;
  }, []); // runs once on mount

  return (
    <div className="app">
      {/* Pass shop nav links via props */}
      <Navbar shopName={SHOP_INFO.name} shopNameEn={SHOP_INFO.nameEn} />

      {/* Pass hero content via props */}
      <Hero
        name={SHOP_INFO.name}
        nameEn={SHOP_INFO.nameEn}
        tagline={SHOP_INFO.tagline}
      />

      {/* About section receives shop name */}
      <About shopName={SHOP_INFO.nameEn} />

      {/* Products section receives the products array via props */}
      <Products products={PRODUCTS} />

      {/* Counter section — standalone state management demo */}
      <Counter />

      {/* Testimonials section receives testimonials array */}
      <Testimonials testimonials={TESTIMONIALS} />

      {/* Footer receives full shop info object */}
      <Footer shopInfo={SHOP_INFO} />
    </div>
  );
}