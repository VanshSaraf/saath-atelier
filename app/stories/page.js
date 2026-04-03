import PageBanner from '../../components/page-banner';
import StoryGrid from '../../components/story-grid';
import {stories} from '../../data/site';

export const metadata = {
  title: 'Stories | Saath Atelier',
};

export default function StoriesPage() {
  return (
    <>
      <PageBanner
        eyebrow="Celebration gallery"
        title="A visual language for weddings that feels warm, premium, and memorable."
        text="Stories, moodboards, and event directions help clients imagine the brand beyond a basic services list."
        ctaHref="/contact"
        ctaLabel="Start your story"
      />

      <section className="section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Featured stories</p>
            <h2>Wedding inspiration curated for modern celebrations</h2>
          </div>
        </div>

        <StoryGrid items={stories} />
      </section>
    </>
  );
}
