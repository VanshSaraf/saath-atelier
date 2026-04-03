import InquiryForm from '../../components/inquiry-form';
import PageBanner from '../../components/page-banner';
import {contactCards, faqItems} from '../../data/site';
import FaqList from '../../components/faq-list';

export const metadata = {
  title: 'Contact | Saath Atelier',
};

export default function ContactPage() {
  return (
    <>
      <PageBanner
        eyebrow="Get in touch"
        title="Share your requirements and let the team respond with the right next step."
        text="This page is ready for real client use with a clean inquiry flow and clear expectation-setting."
      />

      <section className="section">
        <div className="info-card-grid">
          {contactCards.map(item => (
            <article key={item.title} className="step-card">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="contact-layout">
          <div className="contact-copy">
            <p className="eyebrow">Inquiry form</p>
            <h2>Tell us about your plans, city, and preferred support.</h2>
            <p>
              The form below works and returns a success response through the
              built-in API route.
            </p>
          </div>
          <div className="contact-card">
            <InquiryForm />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">FAQs</p>
            <h2>Questions clients usually ask first</h2>
          </div>
        </div>

        <FaqList items={faqItems} />
      </section>
    </>
  );
}
