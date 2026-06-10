import { useState, useEffect } from 'react';
import type { NavLink } from '../types';

interface NavbarProps {
  shopName: string;
  shopNameEn: string;
  navLinks: NavLink[];
}

export default function Navbar({ shopName, shopNameEn, navLinks }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => setMenuOpen(false);

  return (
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
      </ul>

      <button
        className={`navbar__hamburger ${menuOpen ? 'navbar__hamburger--open' : ''}`}
        onClick={() => setMenuOpen(prev => !prev)}
        aria-label="Toggle menu"
      >
        <span /><span /><span />
      </button>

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
  );
}
