// ─── Hero.jsx ──────────────────────────────────────────────────
// Full-screen hero section with animated headline and CTA.
// Props: name, nameEn, tagline
import { useState, useEffect } from 'react';

export default function Hero({ name, nameEn, tagline }) {
  // useEffect: stagger entrance animation classes after mount
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="home" className="hero">
      {/* Warm grain overlay rendered via CSS pseudo-element */}
      <div className="hero__overlay" />

      <div className={`hero__content ${visible ? 'hero__content--visible' : ''}`}>
        {/* Eyebrow label */}
        <p className="hero__eyebrow">✦ Traditional Ethiopian Kokor ✦</p>

        {/* Main headline in Amharic + English */}
        <h1 className="hero__title">
          <span className="hero__title-am">{name}</span>
          <span className="hero__title-divider">|</span>
          <span className="hero__title-en">{nameEn}</span>
        </h1>

        {/* Sub-tagline */}
        <p className="hero__tagline">{tagline}</p>

        {/* CTA Buttons */}
        <div className="hero__actions">
          <a href="#products" className="btn btn--primary">Explore Our Kokor</a>
          <a href="#about" className="btn btn--ghost">Our Story</a>
        </div>

        {/* Decorative scroll indicator */}
        <div className="hero__scroll-hint">
          <span>Scroll to discover</span>
          <div className="hero__scroll-arrow">↓</div>
        </div>
      </div>

      {/* SVG wave divider at bottom */}
      <div className="hero__wave">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="#F7EDD8" />
        </svg>
      </div>
    </section>
  );
}