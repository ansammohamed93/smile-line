import ServicesGrid from "../components/ServicesGrid.jsx";
import Reveal from "../components/Reveal.jsx";
import DrawLine from "../components/DrawLine.jsx";
import { useLang } from "../hooks/useLang.jsx";

export default function Services() {
  const { t } = useLang();
  return (
    <section className="page">
      <div className="container">
        <Reveal className="page__head">
          <span className="eyebrow">{t.services.eyebrow}</span>
          <h1>{t.services.title}</h1>
          <p>{t.services.subtitle}</p>
          <DrawLine className="section__rule" />
        </Reveal>
        <ServicesGrid items={t.services.items} />
      </div>
    </section>
  );
}
