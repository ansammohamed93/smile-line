import Parallax from "../motion/Parallax.jsx";
import { SCENES } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";

export default function Feature() {
  const { t } = useLang();
  const c = t.feature;
  return (
    <section className="feat">
      <div className="feat__media">
        <Parallax shift={120} className="feat__par">
          <img src={SCENES.hands} alt="" loading="lazy" decoding="async" />
        </Parallax>
      </div>
      <div className="feat__copy">
        <span className="eyebrow eyebrow--light">{c.eyebrow}</span>
        <h2>{c.title}</h2>
        <p>{c.lead}</p>
      </div>
    </section>
  );
}
