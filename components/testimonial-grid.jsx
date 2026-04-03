export default function TestimonialGrid({items}) {
  return (
    <div className="testimonial-grid">
      {items.map(item => (
        <article key={item.name} className="quote-card">
          <span className="quote-mark">“</span>
          <p>“{item.quote}”</p>
          <strong>{item.name}</strong>
        </article>
      ))}
    </div>
  );
}
