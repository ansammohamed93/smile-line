import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import { TREATMENTS } from "../content/treatments.js";
import { SCENES } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";

// أول سكشن تحت النافبار: اللي العيادة بتبيعه، بيتسحب بالعرض.
export default function TreatmentsRail() {
  const { t } = useLang();
  const c = t.treatments;
  return (
    <section className="rail section" id="treatments">
      <div className="container rail__head">
        <div>
          <span className="eyebrow">{c.eyebrow}</span>
          <h2 className="rail__title">{c.title}</h2>
        </div>
        <p className="rail__lead">{c.lead}</p>
      </div>

      <div className="rail__track">
        {TREATMENTS.map((item, i) => {
          const copy = c.items[item.id];
          return (
            <Reveal className="card" key={item.id} delay={i * 60}>
              <Link to={`/treatments/${item.id}`} className="card__link">
                <figure className="card__media">
                  <img src={SCENES[item.photo]} alt="" loading="lazy" decoding="async" />
                </figure>
                <div className="card__body">
                  <h3 className="card__name">{copy.name}</h3>
                  <p className="card__blurb">{copy.blurb}</p>
                  <span className="card__price">
                    {c.from} {item.from.toLocaleString("en-US")} {c.egp}
                  </span>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>

      <div className="container">
        <Link className="morelink" to="/treatments"><i />{c.all}</Link>
      </div>
    </section>
  );
}
