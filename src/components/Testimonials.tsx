import { useState } from 'react';
import type { Testimonial } from '../types';

interface TestimonialCardProps {
  testimonial: Testimonial;
  isActive: boolean;
}

function TestimonialCard({ testimonial, isActive }: TestimonialCardProps) {
  return (
    <div className={`testimonial-card ${isActive ? 'testimonial-card--active' : ''}`}>
      <div className="testimonial-card__stars">
        {'★'.repeat(testimonial.stars)}{'☆'.repeat(5 - testimonial.stars)}
      </div>
      <p className="testimonial-card__text">"{testimonial.text}"</p>
      <div className="testimonial-card__author">
        <div className="testimonial-card__avatar">{testimonial.initial}</div>
        <div>
          <p className="testimonial-card__name">{testimonial.name}</p>
          <p className="testimonial-card__location">{testimonial.location}</p>
        </div>
      </div>
    </div>
  );
}

interface TestimonialsProps {
  testimonials: Testimonial[];
}

export default function Testimonials({ testimonials }: TestimonialsProps) {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <p className="section__eyebrow section__eyebrow--light">What People Say</p>
        <h2 className="section__title section__title--light">Voices from the Queue</h2>

        <div className="testimonials__carousel">
          {testimonials.map((t, i) => (
            <TestimonialCard
              key={t.id}
              testimonial={t}
              isActive={i === activeIdx}
            />
          ))}
        </div>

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

      <div className="section__wave">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none">
          <path d="M0,30 C480,0 960,60 1440,20 L1440,60 L0,60 Z" fill="#2C1810" />
        </svg>
      </div>
    </section>
  );
}
