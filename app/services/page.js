import PageBanner from '../../components/page-banner';
import ServiceGrid from '../../components/service-grid';
import {servicePackages, services} from '../../data/site';

export const metadata = {
  title: 'Services | Saath Atelier',
};

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        eyebrow="Offerings"
        title="From matchmaking to mandap, every service is designed to feel elevated."
        text="Use this page to present the breadth of your offering clearly to clients, partners, and families exploring your brand."
        ctaHref="/contact"
        ctaLabel="Enquire now"
      />

      <section className="section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Core services</p>
            <h2>Support for the full wedding and relationship journey</h2>
          </div>
        </div>

        <ServiceGrid items={services} />
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Packages</p>
            <h2>Sample package structure for proposals</h2>
          </div>
        </div>

        <div className="pricing-grid">
          {servicePackages.map(item => (
            <article key={item.name} className="pricing-card">
              <p className="pricing-name">{item.name}</p>
              <h3>{item.price}</h3>
              <p>{item.summary}</p>
              <ul className="bullet-list">
                {item.features.map(feature => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
