export default function ServiceGrid({items}) {
  return (
    <div className="service-stack">
      {items.map((service, index) => (
        <article key={service.title} className="service-card">
          <div
            className="service-media"
            style={{backgroundImage: `url(${service.image})`}}
          >
            <div className="service-media-overlay">
              <span className="service-count">0{index + 1}</span>
            </div>
          </div>
          <div className="service-copy">
            <p className="service-kicker">{service.short}</p>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <ul className="bullet-list">
              {service.bullets.map(point => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <div className="service-link">Tailored planning available</div>
          </div>
        </article>
      ))}
    </div>
  );
}
