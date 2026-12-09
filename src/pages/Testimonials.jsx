import Reveal from "../components/Reveal.jsx";
import TestimonialCard from "../components/TestimonialCard.jsx";
import DrawLine from "../components/DrawLine.jsx";
import { useLang } from "../hooks/useLang.jsx";

export default function Testimonials() {
  const { t } = useLang();
  return (
    <section className="page">
      <div className="container">
        <Reveal className="page__head">
          <span className="eyebrow">{t.testimonials.eyebrow}</span>
          <h1>{t.testimonials.title}</h1>
          <p>{t.testimonials.ratingText}</p>
          <DrawLine className="section__rule" />
        </Reveal>
        <div className="quotes">
          {t.testimonials.items.map((item, i) => (
            <Reveal key={item.name} delay={i * 70}>
              <TestimonialCard item={item} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
