import PageBanner from '../../components/page-banner';
import {brandValues, consultationBenefits, journeySteps} from '../../data/site';

export const metadata = {
  title: 'About | Saath Atelier',
};

export default function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow="About the brand"
        title="A calmer, more elegant way to move from introduction to celebration."
        text="Saath Atelier is designed for modern clients and families who want a polished experience across matchmaking, planning, and premium wedding support."
        ctaHref="/contact"
        ctaLabel="Talk to the team"
      />

      <section className="section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">What we stand for</p>
            <h2>Built around trust, warmth, and premium execution</h2>
          </div>
        </div>

        <div className="step-grid">
          {brandValues.map(item => (
            <article key={item.title} className="step-card">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Process</p>
            <h2>How the journey unfolds</h2>
          </div>
        </div>

        <div className="step-grid">
          {journeySteps.map((item, index) => (
            <article key={item.title} className="step-card">
              <span className="step-number">0{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Why this site works</p>
            <h2>A presentable digital front for client review</h2>
          </div>
        </div>

        <div className="benefit-panel">
          {consultationBenefits.map(item => (
            <div key={item} className="benefit-item">
              {item}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
