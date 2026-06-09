// ─── Counter.jsx ───────────────────────────────────────────────
// Animated stats counter section.
// Demonstrates: useState for counter values, useEffect for animation.
import { useState, useEffect } from 'react';

// ── StatCounter: single animating number ──────────────────────
// Props: target (final number), label, suffix, duration (ms)
function StatCounter({ target, label, suffix = '', duration = 1800 }) {
  // State: current displayed count value
  const [count, setCount] = useState(0);

  // useEffect: animate count from 0 to target when component mounts
  useEffect(() => {
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease-out curve: fast start, slow finish
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration]);

  return (
    <div className="stat-counter">
      <span className="stat-counter__number">
        {count.toLocaleString()}{suffix}
      </span>
      <span className="stat-counter__label">{label}</span>
    </div>
  );
}

// ── ManualCounter: interactive increment/decrement demo ────────
function ManualCounter() {
  // State: number of loaves in a custom order
  const [loaves, setLoaves] = useState(1);
  const MIN = 1;
  const MAX = 50;

  const decrement = () => setLoaves(prev => Math.max(MIN, prev - 1));
  const increment = () => setLoaves(prev => Math.min(MAX, prev + 1));

  return (
    <div className="manual-counter">
      <p className="manual-counter__label">Build Your Order</p>
      <div className="manual-counter__controls">
        <button
          className="manual-counter__btn"
          onClick={decrement}
          disabled={loaves <= MIN}
          aria-label="Decrease"
        >
          −
        </button>
        <span className="manual-counter__value">{loaves}</span>
        <button
          className="manual-counter__btn"
          onClick={increment}
          disabled={loaves >= MAX}
          aria-label="Increase"
        >
          +
        </button>
      </div>
      <p className="manual-counter__total">
        {loaves} {loaves === 1 ? 'loaf' : 'loaves'} ·{' '}
        <strong>{(loaves * 35).toLocaleString()} ETB</strong>
      </p>
      <a
        href={`tel:+251912345678`}
        className="btn btn--primary"
        style={{ marginTop: '1rem' }}
      >
        Call to Reserve
      </a>
    </div>
  );
}

// ── Main Counter Section ───────────────────────────────────────
export default function Counter() {
  const STATS = [
    { target: 12400, label: 'Loaves Sold',       suffix: '+' },
    { target: 3,     label: 'Generations',        suffix: '' },
    { target: 98,    label: 'Happy Customers %',  suffix: '%' },
    { target: 7,     label: 'Days a Week',         suffix: '' },
  ];

  return (
    <section id="stats" className="counter-section">
      <div className="container">
        <p className="section__eyebrow">By the Numbers</p>
        <h2 className="section__title">Our Kokor, by the Numbers</h2>

        {/* Animated stat counters — each is a reusable child component */}
        <div className="counter-section__stats">
          {STATS.map((s, i) => (
            <StatCounter
              key={i}
              target={s.target}
              label={s.label}
              suffix={s.suffix}
              duration={1600 + i * 200}
            />
          ))}
        </div>

        {/* Interactive order counter */}
        <ManualCounter />
      </div>
    </section>
  );
}