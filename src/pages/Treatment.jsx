import { Link, useParams } from "react-router-dom";
import { TREATMENTS, treatmentById } from "../content/treatments.js";
import { SCENES } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { site } from "../content/site.js";

export default function Treatment() {
  const { id } = useParams();
  const { t } = useLang();
  const item = treatmentById(id);
  const c = t.treatments;
  const copy = item ? c.items[item.id] : null;
  usePageTitle(copy ? copy.name : t.pages.treatments.title);

  if (!item) {
    return (
      <div className="inner container">
        <h1>{t.pages.treatments.title}</h1>
        <Link className="morelink" to="/treatments"><i />{c.all}</Link>
      </div>
    );
  }

  const idx = TREATMENTS.findIndex((x) => x.id === item.id);
  const next = TREATMENTS[(idx + 1) % TREATMENTS.length];

  return (
    <article className="dish">
      <div className="dish__hero">
        <img src={SCENES[item.photo]} alt="" />
        <div className="dish__head container">
          <span className="eyebrow eyebrow--light">{c.sections[item.section]}</span>
          <h1>{copy.name}</h1>
          <p>{copy.blurb}</p>
        </div>
      </div>

      <div className="container dish__body">
        <dl className="dish__facts">
          <div><dt>{t.treatment.time}</dt><dd>{item.minutes} {c.minutes}</dd></div>
          <div><dt>{t.treatment.price}</dt><dd>{item.from.toLocaleString("en-US")} {c.egp}</dd></div>
        </dl>

        <div className="dish__text">
          <h2>{t.treatment.what}</h2>
          <p>{copy.blurb}</p>
          <h2>{t.treatment.steps}</h2>
          <ol className="dish__steps">
            {t.steps.items.map((s) => (
              <li key={s.t}><span>{s.t}</span><em>{s.d}</em></li>
            ))}
          </ol>
        </div>
      </div>

      <div className="container dish__foot">
        <a className="btn btn--mint" href={site.contact.whatsapp} target="_blank" rel="noreferrer">{t.hero.cta}</a>
        <Link className="morelink" to={`/treatments/${next.id}`}><i />{t.treatment.next}: {c.items[next.id].name}</Link>
      </div>
    </article>
  );
}
