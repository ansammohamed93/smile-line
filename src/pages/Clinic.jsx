import Parallax from "../motion/Parallax.jsx";
import { SCENES } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { site } from "../content/site.js";

export default function Clinic() {
  const { t, lang } = useLang();
  const p = t.pages.clinic;
  usePageTitle(p.title);
  const shots = [SCENES.chair, SCENES.tools, SCENES.reception, SCENES.room];
  return (
    <div className="inner">
      <header className="inner__head container">
        <span className="eyebrow">{t.clinic.eyebrow}</span>
        <h1>{p.title}</h1>
        <p>{p.lead}</p>
      </header>

      <div className="container">
        <div className="clinic__hero">
          <Parallax shift={90} className="clinic__par">
            <img src={SCENES.chair} alt={t.clinic.rooms[0]} />
          </Parallax>
        </div>
        <ul className="clinic__grid">
          {shots.slice(1).map((src, i) => (
            <li key={src}>
              <img src={src} alt={t.clinic.rooms[i] || ""} loading="lazy" />
            </li>
          ))}
        </ul>
        <div className="clinic__note">
          <p>{t.clinic.lead}</p>
          <p className="clinic__addr">{lang === "ar" ? site.address.ar : site.address.en}</p>
        </div>
      </div>
    </div>
  );
}
