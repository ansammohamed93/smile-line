import { useLang } from "../hooks/useLang.jsx";
import { site } from "../content/site.js";

export default function Hours() {
  const { t } = useLang();
  const c = t.hours;
  return (
    <section className="hours">
      <div className="container hours__in">
        <span className="eyebrow eyebrow--light">{c.eyebrow}</span>
        <h2 className="hours__title">{c.title}</h2>
        <p className="hours__lead">{c.lead}</p>
        <p className="hours__addr">{c.address}</p>
        <a className="btn btn--ghost btn--light" href={`tel:${site.phone.replace(/\s/g, "")}`}>{c.call}</a>
      </div>
    </section>
  );
}
