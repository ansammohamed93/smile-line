import { Link, Navigate, useParams } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import DrawLine from "../components/DrawLine.jsx";
import ServiceIcon from "../components/ServiceIcon.jsx";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { contact } from "../content/contact-info.js";
import "../styles/treatment.css";

// One page per treatment. The name and icon come from the card list, the rest
// from the matching entry in the treatments content file, so an unknown slug
// falls back to the services list instead of rendering an empty page.
export default function Treatment() {
  const { slug } = useParams();
  const { t } = useLang();
  const service = t.services.items.find((item) => item.slug === slug);
  const detail = t.treatments.items[slug];
  const tr = t.treatments;

  usePageTitle(service ? `${service.title} | ${t.common.clinicName}` : null);

  if (!service || !detail) return <Navigate to="/services" replace />;

  const others = t.services.items.filter((item) => item.slug !== slug).slice(0, 3);

  return (
    <section className="page treatment">
      <div className="container">
        <Link to="/services" className="treatment__back">
          <span aria-hidden="true">←</span>
          {tr.back}
        </Link>

        <Reveal className="treatment__head">
          <span className="service__icon treatment__icon">
            <ServiceIcon name={service.icon} />
          </span>
          <h1>{service.title}</h1>
          <p>{detail.intro}</p>
          <DrawLine className="section__rule" />
        </Reveal>

        <Reveal className="treatment__meta">
          <dl>
            <div>
              <dt>{tr.meta.duration}</dt>
              <dd>{detail.duration}</dd>
            </div>
            <div>
              <dt>{tr.meta.sessions}</dt>
              <dd>{detail.sessions}</dd>
            </div>
            <div>
              <dt>{tr.meta.price}</dt>
              <dd>{detail.price}</dd>
            </div>
          </dl>
          <p className="treatment__note">{tr.meta.priceNote}</p>
        </Reveal>

        <div className="treatment__cols">
          <Reveal className="treatment__block">
            <h2>{tr.forTitle}</h2>
            <ul className="treatment__list">
              {detail.forWho.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="treatment__block" delay={80}>
            <h2>{tr.stepsTitle}</h2>
            <ol className="treatment__steps">
              {detail.steps.map((line, i) => (
                <li key={line}>
                  <span className="treatment__step-no" aria-hidden="true">
                    {i + 1}
                  </span>
                  {line}
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        <Reveal className="treatment__block">
          <h2>{tr.faqTitle}</h2>
          <div className="treatment__faq">
            {detail.faq.map((item) => (
              <details key={item.q} className="faq">
                <summary>
                  {item.q}
                  <span className="faq__mark" aria-hidden="true" />
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </Reveal>

        <Reveal className="treatment__cta">
          <div>
            <h2>{tr.ctaTitle}</h2>
            <p>{tr.ctaText}</p>
          </div>
          <div className="treatment__cta-actions">
            <Link className="btn btn--primary" to="/contact">
              {tr.ctaBook}
              <span className="btn__arrow" aria-hidden="true">
                ←
              </span>
            </Link>
            <a
              className="btn btn--ghost"
              href={contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              {tr.ctaWhatsapp}
            </a>
          </div>
        </Reveal>

        <Reveal className="treatment__related">
          <h2>{tr.relatedTitle}</h2>
          <div className="treatment__related-grid">
            {others.map((item) => (
              <Link key={item.slug} to={`/services/${item.slug}`} className="related">
                <span className="service__icon">
                  <ServiceIcon name={item.icon} />
                </span>
                <span>{item.title}</span>
                <span className="related__arrow" aria-hidden="true">
                  ←
                </span>
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
