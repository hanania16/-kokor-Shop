import { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import CartDrawer from './CartDrawer';
import type { NavLink, Product } from '../types';

interface NavbarProps {
  shopName: string;
  shopNameEn: string;
  navLinks: NavLink[];
  products: Product[];
}

export default function Navbar({ shopName, shopNameEn, navLinks, products }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const { totalItems } = useCart();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <>
      <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <a href="#home" className="navbar__brand">
          <span className="navbar__brand-am">{shopName}</span>
          <span className="navbar__brand-en">{shopNameEn}</span>
        </a>

        <ul className="navbar__links">
          {navLinks.map(link => (
            <li key={link.href}>
              <a href={link.href} className="navbar__link">{link.label}</a>
            </li>
          ))}
          <li>
            <a href="#products" className="navbar__cta-btn">Order Now</a>
          </li>
          <li>
            <button
              className="navbar__cart-btn"
              onClick={() => setCartOpen(true)}
              aria-label="Open cart"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
              </svg>
              {totalItems > 0 && (
                <span className="navbar__cart-badge">{totalItems}</span>
              )}
            </button>
          </li>
        </ul>

        <div className="navbar__right">
          <button
            className="navbar__cart-btn navbar__cart-btn--mobile"
            onClick={() => setCartOpen(true)}
            aria-label="Open cart"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
            {totalItems > 0 && (
              <span className="navbar__cart-badge">{totalItems}</span>
            )}
          </button>
          <button
            className={`navbar__hamburger ${menuOpen ? 'navbar__hamburger--open' : ''}`}
            onClick={() => setMenuOpen(prev => !prev)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>

        <div className={`navbar__drawer ${menuOpen ? 'navbar__drawer--open' : ''}`}>
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              className="navbar__drawer-link"
              onClick={handleLinkClick}
            >
              {link.label}
            </a>
          ))}
          <a href="#products" className="navbar__cta-btn navbar__cta-btn--mobile" onClick={handleLinkClick}>
            Order Now
          </a>
        </div>
      </nav>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} products={products} />
    </>
  );
}
