import Link from 'next/link';
import FaqList from '../components/faq-list';
import InquiryForm from '../components/inquiry-form';
import ProfileGrid from '../components/profile-grid';
import ServiceGrid from '../components/service-grid';
import StoryGrid from '../components/story-grid';
import TestimonialGrid from '../components/testimonial-grid';
import {
  brandValues,
  destinationTags,
  experienceNotes,
  faqItems,
  featuredMatches,
  heroStats,
  homeShowcase,
  journeySteps,
  services,
  stories,
  testimonials,
} from '../data/site';

export default function HomePage() {
  return (
    <main className="page-shell">
      <section className="hero-section">
        <div className="destination-strip" aria-label="service locations">
          {destinationTags.map(tag => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Premium wedding-first experience</p>
            <h1>
              A more elegant digital home for matchmaking and wedding planning.
            </h1>
            <p className="hero-text">
              Saath Atelier brings curated introductions, celebration design,
              and luxury hospitality into one editorial, premium-facing
              experience.
            </p>

            <div className="hero-actions">
              <Link className="primary-button" href="/contact">
                Book a consultation
              </Link>
              <Link className="secondary-button" href="/services">
                Explore services
              </Link>
            </div>

            <div className="hero-stats">
              {heroStats.map(item => (
                <div key={item.label} className="stat-card">
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-card tall-card">
              <img
                src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80"
                alt="Couple"
              />
              <div className="image-caption">
                <span>Featured experience</span>
                <strong>Private introductions, then beautifully planned celebrations</strong>
              </div>
            </div>
            <div className="hero-image-card floating-card">
              <img
                src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80"
                alt="Wedding decor"
              />
            </div>
            <div className="hero-note-card">
              <p className="hero-note-label">Designed for</p>
              <div className="hero-note-list">
                {experienceNotes.map(note => (
                  <span key={note}>{note}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section dark-spotlight">
        <div className="section-heading section-heading-light">
          <div>
            <p className="eyebrow eyebrow-light">What makes it feel premium</p>
            <h2>Less clutter, more atmosphere, and a stronger sense of occasion</h2>
          </div>
        </div>

        <div className="showcase-grid">
          {homeShowcase.map((item, index) => (
            <article key={item.title} className={`showcase-card showcase-${index + 1}`}>
              <span className="showcase-index">0{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section editorial-section" id="matches">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Curated profiles</p>
            <h2>Profiles framed with warmth, context, and stronger visual appeal</h2>
          </div>
          <p className="section-description">
            The profile area now feels more editorial and premium instead of
            looking like a standard app grid.
          </p>
        </div>

        <ProfileGrid profiles={featuredMatches.slice(0, 3)} />
        <div className="section-link-row">
          <Link className="secondary-button" href="/matches">
            View all featured profiles
          </Link>
        </div>
      </section>

      <section className="section split-story-section" id="services">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Wedding concierge</p>
            <h2>Services shaped like a luxury studio, not a generic vendor list</h2>
          </div>
          <p className="section-description">
            Each service is presented as part of one coherent premium brand
            rather than separate disconnected offerings.
          </p>
        </div>

        <ServiceGrid items={services.slice(0, 3)} />
      </section>

      <section className="section process-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">How it works</p>
            <h2>One journey, three beautifully simple steps</h2>
          </div>
        </div>

        <div className="step-grid">
          {journeySteps.map((step, index) => (
            <article key={step.title} className="step-card">
              <span className="step-number">0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section muted-band">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Brand values</p>
            <h2>The tone of the journey matters as much as the outcome</h2>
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

      <section className="section gallery-section" id="stories">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Celebration inspiration</p>
            <h2>An editorial gallery for stories, moodboards, and wedding direction</h2>
          </div>
        </div>

        <StoryGrid items={stories} />
      </section>

      <section className="section testimonial-section dark-quote-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow eyebrow-light">Client words</p>
            <h2>Designed to feel reassuring, polished, and deeply personal</h2>
          </div>
        </div>

        <TestimonialGrid items={testimonials} />
      </section>

      <section className="section faq-shell">
        <div className="section-heading">
          <div>
            <p className="eyebrow">FAQs</p>
            <h2>Clear answers for first-time visitors</h2>
          </div>
        </div>

        <FaqList items={faqItems} />
      </section>

      <section className="section contact-section" id="contact">
        <div className="contact-layout">
          <div className="contact-copy">
            <p className="eyebrow">Get started</p>
            <h2>Tell us what you need and let the team follow up with a more tailored conversation.</h2>
            <p>
              Use this inquiry form for matchmaking, wedding planning,
              photography, decor, or full concierge support.
            </p>
          </div>
          <div className="contact-card">
            <InquiryForm />
          </div>
        </div>
      </section>
    </main>
  );
}
