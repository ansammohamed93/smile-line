import { useLang } from "../hooks/useLang.jsx";
import { SCENES } from "../content/photos.js";
import { site } from "../content/site.js";

export default function Cta() {
  const { t } = useLang();
  const c = t.cta;
  return (
    <section className="cta">
      <img className="cta__bg" src={SCENES.light} alt="" loading="lazy" />
      <div className="cta__in">
        <h2>{c.title}</h2>
        <p>{c.lead}</p>
        <a className="btn btn--mint" href={site.contact.whatsapp} target="_blank" rel="noreferrer">{c.button}</a>
      </div>
    </section>
  );
}
