interface HeroProps {
  name: string;
  nameEn: string;
  tagline: string;
}

export default function Hero({ name, nameEn, tagline }: HeroProps) {
  return (
    <section id="home" className="hero">
      <div className="hero__content">
        <p className="hero__eyebrow">Traditional Ethiopian Kokor</p>

        <h1 className="hero__title">
          <span className="hero__title-am">{name}</span>
          <span className="hero__title-divider">|</span>
          <span className="hero__title-en">{nameEn}</span>
        </h1>

        <p className="hero__tagline">{tagline}</p>

        <div className="hero__actions">
          <a href="#products" className="btn btn--primary">Explore Our Kokor</a>
          <a href="#about" className="btn btn--ghost">Our Story</a>
        </div>
      </div>

      <div className="hero__wave">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="#F7EDD8" />
        </svg>
      </div>
    </section>
  );
}
