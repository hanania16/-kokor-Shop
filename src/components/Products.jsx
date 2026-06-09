// ─── Products.jsx ──────────────────────────────────────────────
// Featured products section. Maps over products array and renders ProductCards.
// Props: products (array of product objects)
import ProductCard from './ProductCard.jsx';

export default function Products({ products }) {
  return (
    <section id="products" className="products">
      <div className="container">
        <p className="section__eyebrow section__eyebrow--light">What We Bake</p>
        <h2 className="section__title section__title--light">Our Kokor Varieties</h2>
        <p className="section__subtitle">
          Each variety is baked fresh each morning. Prices are per piece.
          Available until sold out — arrive early!
        </p>

        {/* Grid of ProductCard components — props passed per item */}
        <div className="products__grid">
          {products.map(product => (
            // Key prop is required when mapping over lists in React
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <p className="products__note">
          🕖 Baked fresh from <strong>6 AM</strong> daily · 
          📍 Bole Sub-City · 
          📞 +251 91 234 5678
        </p>
      </div>

      {/* Wave into counter section */}
      <div className="section__wave section__wave--cream">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none">
          <path d="M0,20 C360,60 1080,0 1440,40 L1440,60 L0,60 Z" fill="#F7EDD8" />
        </svg>
      </div>
    </section>
  );
}