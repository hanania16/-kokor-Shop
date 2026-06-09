// ─── About.jsx ─────────────────────────────────────────────────
// About section with shop story and feature highlights.
// Props: shopName
export default function About({ shopName }) {
  const HIGHLIGHTS = [
    { icon: '🏺', title: 'Clay-Oven Baked',   text: 'Every loaf is slow-fired in a traditional mitad for a crust no modern oven replicates.' },
    { icon: '🌿', title: 'Natural Spices',    text: 'We source korarima, mitmita, and berebere directly from highland farmers in Kaffa and Tigray.' },
    { icon: '👩‍🍳', title: '3 Generations',   text: 'Our recipe was passed down from Weizero Almaz, who sold Kokor at the Merkato in the 1960s.' },
    { icon: '📦', title: 'Fresh Daily',        text: 'We bake before sunrise so your Kokor is at peak warmth and fragrance by 7 AM every morning.' },
  ];

  return (
    <section id="about" className="about">
      <div className="container">
        {/* Section label */}
        <p className="section__eyebrow">Who We Are</p>
        <h2 className="section__title">The Story Behind {shopName}</h2>

        <div className="about__grid">
          {/* Text column */}
          <div className="about__text">
            <p className="about__lead">
              In a sun-warmed corner of Bole, where the scent of coffee mingles
              with roasting spices, you'll find our clay oven glowing before dawn.
            </p>
            <p>
              Kokor is one of Ethiopia's oldest breads — dense, aromatic, and deeply
              satisfying. For decades it lived only in grandmothers' kitchens and
              roadside stalls. We exist to honour that tradition while bringing it
              to a new generation of Addis Ababa food lovers.
            </p>
            <p>
              Every ingredient is sourced by hand. Every loaf is shaped by hand.
              No shortcuts, no artificial preservatives — just grain, spice, fire,
              and time.
            </p>
            <a href="#products" className="btn btn--primary" style={{ marginTop: '1.5rem', display: 'inline-block' }}>
              See Our Menu
            </a>
          </div>

          {/* Highlights grid */}
          <div className="about__highlights">
            {HIGHLIGHTS.map((h, i) => (
              <div key={i} className="highlight-card">
                <span className="highlight-card__icon">{h.icon}</span>
                <h3 className="highlight-card__title">{h.title}</h3>
                <p className="highlight-card__text">{h.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Wave divider */}
      <div className="section__wave section__wave--amber">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none">
          <path d="M0,30 C480,60 960,0 1440,30 L1440,60 L0,60 Z" fill="#2C1810" />
        </svg>
      </div>
    </section>
  );
}