import { Link } from "react-router-dom";
import Hero from "../components/Hero.jsx";
import ServicesGrid from "../components/ServicesGrid.jsx";
import TestimonialCard from "../components/TestimonialCard.jsx";
import ContactCard from "../components/ContactCard.jsx";
import Reveal from "../components/Reveal.jsx";
import DrawLine from "../components/DrawLine.jsx";
import { useLang } from "../hooks/useLang.jsx";
import { images } from "../content/images.js";
import "../styles/about.css";

export default function Home() {
  const { t } = useLang();

  return (
    <>
      <Hero images={images} />

      <section className="section">
        <div className="container">
          <Reveal className="section__head">
            <span className="eyebrow">{t.services.eyebrow}</span>
            <h2>{t.services.title}</h2>
            <p>{t.services.subtitle}</p>
            <DrawLine className="section__rule" />
          </Reveal>
          <ServicesGrid items={t.services.items} limit={6} />
        </div>
      </section>

      <section className="section section--alt">
        <div className="container about">
          <Reveal className="about__media about__media--portrait">
            <img src={images.portrait} alt={t.about.portraitAlt} loading="lazy" />
          </Reveal>
          <Reveal className="about__body">
            <span className="eyebrow">{t.about.eyebrow}</span>
            <h2>{t.about.title}</h2>
            <p>{t.about.text}</p>
            <Link to="/about" className="link-arrow">
              {t.nav.about}
              <span aria-hidden="true">←</span>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section__head">
            <span className="eyebrow">{t.testimonials.eyebrow}</span>
            <h2>{t.testimonials.title}</h2>
            <p>{t.testimonials.ratingText}</p>
          </Reveal>
          <div className="quotes">
            {t.testimonials.items.slice(0, 3).map((item, i) => (
              <Reveal key={item.name} delay={i * 70}>
                <TestimonialCard item={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container contact-home">
          <Reveal>
            <span className="eyebrow">{t.contact.eyebrow}</span>
            <h2>{t.contact.title}</h2>
          </Reveal>
          <Reveal delay={80}>
            <ContactCard />
          </Reveal>
        </div>
      </section>
    </>
  );
}
