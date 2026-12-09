import "../styles/testimonials.css";
export default function TestimonialCard({ item }) {
  return (
    <figure className="quote">
      <div className="quote__stars" aria-hidden="true">★★★★★</div>
      <blockquote>{item.quote}</blockquote>
      <figcaption>
        <span className="quote__avatar" aria-hidden="true">{item.initials}</span>
        <span>
          <strong>{item.name}</strong>
          <small>{item.tag}</small>
        </span>
      </figcaption>
    </figure>
  );
}
