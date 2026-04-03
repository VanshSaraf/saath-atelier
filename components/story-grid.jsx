export default function StoryGrid({items}) {
  return (
    <div className="story-grid">
      {items.map((story, index) => (
        <article key={story.title} className="story-card">
          <div className="story-image-shell">
            <img src={story.image} alt={story.title} />
            <div className="story-label">Story 0{index + 1}</div>
          </div>
          <div className="story-copy">
            <h3>{story.title}</h3>
            <p>{story.text}</p>
            <span className="story-read">View concept direction</span>
          </div>
        </article>
      ))}
    </div>
  );
}
