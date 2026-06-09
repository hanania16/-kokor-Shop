// ─── Testimonials.jsx ──────────────────────────────────────────
// Customer testimonials with a carousel/tab switcher.
// Props: testimonials (array of { id, name, location, text, stars, initial })
import { useState, useEffect } from 'react';

// ── Single testimonial card ────────────────────────────────────
// Props: testimonial object, isActive boolean
function TestimonialCard({ testimonial, isActive }) {
  return (
    <div className={`testimonial-card ${isActive ? 'testimonial-card--active' : ''}`}>
      {/* Star rating */}
      <div className="testimonial-card__stars">
        {'★'.repeat(testimonial.stars)}{'☆'.repeat(5 - testimonial.stars)}
      </div>
      {/* Quote text */}
      <p className="testimonial-card__text">"{testimonial.text}"</p>
      {/* Author info */}
      <div className="testimonial-card__author">
        <div className="testimonial-card__avatar">{testimonial.initial}</div>
        <div>
          <p className="testimonial-card__name">{testimonial.name}</p>
          <p className="testimonial-card__location">📍 {testimonial.location}</p>
        </div>
      </div>
    </div>
  );
}

// ── Main Testimonials Section ──────────────────────────────────
export default function Testimonials({ testimonials }) {
  // State: index of the currently shown testimonial
  const [activeIdx, setActiveIdx] = useState(0);

  // useEffect: auto-rotate testimonials every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIdx(prev => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval); // cleanup on unmount
  }, [testimonials.length]);

  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <p className="section__eyebrow section__eyebrow--light">What People Say</p>
        <h2 className="section__title section__title--light">Voices from the Queue</h2>

        {/* Cards — only active one is fully visible */}
        <div className="testimonials__carousel">
          {testimonials.map((t, i) => (
            <TestimonialCard
              key={t.id}
              testimonial={t}
              isActive={i === activeIdx}
            />
          ))}
        </div>

        {/* Dot navigation — clicking changes active index */}
        <div className="testimonials__dots">
          {testimonials.map((_, i) => (
            <button
              key={i}
              className={`testimonials__dot ${i === activeIdx ? 'testimonials__dot--active' : ''}`}
              onClick={() => setActiveIdx(i)}
              aria-label={`View testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Wave into footer */}
      <div className="section__wave section__wave--espresso">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none">
          <path d="M0,30 C480,0 960,60 1440,20 L1440,60 L0,60 Z" fill="#2C1810" />
        </svg>
      </div>
    </section>
  );
}