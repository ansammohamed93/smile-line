import { useState } from "react";
import Reveal from "../components/Reveal.jsx";
import { SCENES } from "../content/photos.js";
import { TREATMENTS } from "../content/treatments.js";
import { useLang } from "../hooks/useLang.jsx";

// السكشن المميز: صورة سن حقيقية، ودوس على النقطة اللي حوالين السن اللي بيوجعك،
// والصفحة بتقولك العلاج وسعره.
const DOTS = [
  { id: "hygiene", x: 35, y: 39.5 },
  { id: "filling", x: 45, y: 38.5 },
  { id: "root", x: 53, y: 38 },
  { id: "veneer", x: 61, y: 38 },
  { id: "whitening", x: 69, y: 38.5 },
  { id: "braces", x: 78, y: 39.5 },
];

export default function SmileMap() {
  const { t } = useLang();
  const c = t.map;
  const [active, setActive] = useState("root");
  const item = TREATMENTS.find((x) => x.id === active) || TREATMENTS[0];
  const copy = t.treatments.items[item.id];

  return (
    <section className="map section">
      <div className="container map__head">
        <span className="eyebrow">{c.eyebrow}</span>
        <h2 className="map__title">{c.title}</h2>
        <p className="map__lead">{c.lead}</p>
      </div>

      <div className="container map__in">
        <Reveal className="map__photo" y={30}>
          <img src={SCENES.map} alt="" loading="lazy" decoding="async" />
          {DOTS.map((d) => (
            <button
              key={d.id}
              className={`map__dot ${active === d.id ? "is-on" : ""}`}
              style={{ "--x": `${d.x}%`, "--y": `${d.y}%` }}
              onClick={() => setActive(d.id)}
              aria-label={t.treatments.items[d.id].name}
              aria-pressed={active === d.id}
            >
              <i />
            </button>
          ))}
        </Reveal>

        <div className="map__panel">
          <span className="map__step">{c.pick}</span>
          <h3 className="map__name">{copy.name}</h3>
          <p className="map__blurb">{copy.blurb}</p>
          <dl className="map__facts">
            <div><dt>{t.treatment.price}</dt><dd>{item.from.toLocaleString("en-US")} {t.treatments.egp}</dd></div>
            <div><dt>{t.treatment.time}</dt><dd>{item.minutes} {t.treatments.minutes}</dd></div>
          </dl>
          <img className="map__thumb" src={SCENES[item.photo]} alt="" loading="lazy" />
        </div>
      </div>
    </section>
  );
}
