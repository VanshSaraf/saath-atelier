import PageBanner from '../../components/page-banner';
import ProfileGrid from '../../components/profile-grid';
import {featuredMatches, testimonials} from '../../data/site';
import TestimonialGrid from '../../components/testimonial-grid';

export const metadata = {
  title: 'Matches | Saath Atelier',
};

export default function MatchesPage() {
  return (
    <>
      <PageBanner
        eyebrow="Featured profiles"
        title="Curated introductions presented with clarity and warmth."
        text="These sample profiles help communicate how the platform can present potential matches in a modern, premium, and respectful format."
        ctaHref="/contact"
        ctaLabel="Request private consultation"
      />

      <section className="section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Profiles</p>
            <h2>Sample featured matches</h2>
          </div>
        </div>

        <ProfileGrid profiles={featuredMatches} />
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Experience</p>
            <h2>Why clients choose premium matchmaking</h2>
          </div>
        </div>

        <TestimonialGrid items={testimonials} />
      </section>
    </>
  );
}
