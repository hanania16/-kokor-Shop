import { useState, useEffect, useRef } from 'react';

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

function AnimatedStat({ value, label }: { value: string; label: string }) {
  const numeric = parseInt(value.replace(/\D/g, ''), 10) || 0;
  const hasPlus = value.includes('+');
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const counted = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !counted.current) {
          counted.current = true;
          const target = numeric;
          const duration = 1500;
          const step = Math.max(1, Math.floor(target / 60));
          const interval = setInterval(() => {
            setDisplay(prev => {
              const next = prev + step;
              if (next >= target) {
                clearInterval(interval);
                return target;
              }
              return next;
            });
          }, duration / (target / step));
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [numeric]);

  return (
    <div className="stat-counter" ref={ref}>
      <span className="stat-counter__number">
        {display.toLocaleString()}{hasPlus ? '+' : ''}
      </span>
      <span className="stat-counter__label">{label}</span>
    </div>
  );
}

export default function Counter() {
  interface Stat {
    value: string;
    label: string;
  }

  const STATS: Stat[] = [
    { value: '12400+', label: 'Loaves Sold' },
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
            <AnimatedStat key={i} value={s.value} label={s.label} />
          ))}
        </div>

        <ManualCounter />
      </div>
    </section>
  );
}
