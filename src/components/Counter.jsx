import { useState } from 'react';

function ManualCounter() {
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

export default function Counter() {
  const STATS = [
    { value: '12,400+', label: 'Loaves Sold' },
    { value: '3',       label: 'Generations' },
    { value: '98%',     label: 'Happy Customers' },
    { value: '7',       label: 'Days a Week' },
  ];

  return (
    <section id="stats" className="counter-section">
      <div className="container">
        <p className="section__eyebrow">By the Numbers</p>
        <h2 className="section__title">Our Kokor, by the Numbers</h2>

        <div className="counter-section__stats">
          {STATS.map((s, i) => (
            <div key={i} className="stat-counter">
              <span className="stat-counter__number">{s.value}</span>
              <span className="stat-counter__label">{s.label}</span>
            </div>
          ))}
        </div>

        <ManualCounter />
      </div>
    </section>
  );
}
