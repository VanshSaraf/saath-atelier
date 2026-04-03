export default function PageBanner({eyebrow, title, text, ctaHref, ctaLabel}) {
  return (
    <section className="page-banner section">
      <div className="banner-card">
        <div className="banner-copy">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="banner-text">{text}</p>
          {ctaHref && ctaLabel ? (
            <a className="primary-button" href={ctaHref}>
              {ctaLabel}
            </a>
          ) : null}
        </div>
        <div className="banner-side">
          <div className="banner-side-top">Private consultations</div>
          <div className="banner-side-number">01</div>
          <p className="banner-side-copy">
            A polished presentation space for premium matchmaking and wedding
            planning.
          </p>
        </div>
      </div>
    </section>
  );
}
