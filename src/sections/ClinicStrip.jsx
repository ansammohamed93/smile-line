import { Link } from "react-router-dom";
import Parallax from "../motion/Parallax.jsx";
import Reveal from "../components/Reveal.jsx";
import { SCENES } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";

export default function ClinicStrip() {
  const { t } = useLang();
  const c = t.clinic;
  const shots = [SCENES.chair, SCENES.tools, SCENES.reception];
  return (
    <section className="strip section">
      <div className="container strip__head">
        <span className="eyebrow">{c.eyebrow}</span>
        <h2 className="strip__title">{c.title}</h2>
        <p className="strip__lead">{c.lead}</p>
      </div>
      <div className="strip__row">
        {shots.map((src, i) => (
          <Reveal className={`strip__cell strip__cell--${i}`} key={src} delay={i * 90} y={34}>
            <Parallax shift={i % 2 ? 46 : 76} className="strip__par">
              <img src={src} alt={c.rooms[i]} loading="lazy" decoding="async" />
            </Parallax>
            <span className="strip__cap">{c.rooms[i]}</span>
          </Reveal>
        ))}
      </div>
      <div className="container">
        <Link className="morelink" to="/clinic"><i />{c.more}</Link>
      </div>
    </section>
  );
}
