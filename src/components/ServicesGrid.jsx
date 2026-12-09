import { Link } from "react-router-dom";
import Reveal from "./Reveal.jsx";
import ServiceIcon from "./ServiceIcon.jsx";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/services.css";

// Each card is the door to its own page, so the grid and the detail pages share
// one source for names and icons.
export default function ServicesGrid({ items, limit }) {
  const { t } = useLang();
  const list = limit ? items.slice(0, limit) : items;
  return (
    <div className="services__grid">
      {list.map((item, i) => (
        <Reveal key={item.slug} className="service" delay={i * 60}>
          <Link to={`/services/${item.slug}`} className="service__link">
            <span className="service__icon">
              <ServiceIcon name={item.icon} />
            </span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            <span className="service__more">
              {t.treatments.more}
              <span aria-hidden="true">←</span>
            </span>
          </Link>
        </Reveal>
      ))}
      {limit && items.length > limit ? (
        <Reveal className="service service--more" delay={limit * 60}>
          <h3>{t.services.title}</h3>
          <Link to="/services" className="link-arrow">
            {t.nav.services}
            <span aria-hidden="true">←</span>
          </Link>
        </Reveal>
      ) : null}
    </div>
  );
}
