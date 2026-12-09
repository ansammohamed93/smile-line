import Reveal from "../components/Reveal.jsx";
import Stats from "../components/Stats.jsx";
import DrawLine from "../components/DrawLine.jsx";
import { useLang } from "../hooks/useLang.jsx";
import { images, asset } from "../content/images.js";

export default function About() {
  const { t } = useLang();
  return (
    <section className="page">
      <div className="container">
        <Reveal className="page__head">
          <span className="eyebrow">{t.about.eyebrow}</span>
          <h1>{t.about.title}</h1>
          <DrawLine className="section__rule" />
        </Reveal>

        <div className="about">
          <Reveal className="about__media">
            <img src={images.about} alt={t.about.imageAlt} loading="lazy" />
          </Reveal>
          <Reveal className="about__body">
            <p>{t.about.text}</p>
            <ul className="about__features">
              {t.about.features.map((f) => (
                <li key={f.title}>
                  <strong>{f.title}</strong>
                  <span>{f.text}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal className="about__stats">
          <h2>{t.about.statsTitle}</h2>
          <Stats items={t.about.stats} />
        </Reveal>

        <Reveal className="doctors">
          <h2>{t.doctors.title}</h2>
          <p>{t.doctors.subtitle}</p>
          <ul className="doctors__list">
            {t.doctors.items.map((d) => (
              <li key={d.name} className="doctor">
                <img src={asset(d.image)} alt={d.name} loading="lazy" />
                <strong>{d.name}</strong>
                <span>{d.role}</span>
                <p>{d.bio}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
