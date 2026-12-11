import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { site } from "../content/site.js";
import Contacts from "../components/Contacts.jsx";

export default function Visit() {
  const { t, lang } = useLang();
  const p = t.pages.visit;
  usePageTitle(p.title);
  return (
    <div className="inner">
      <header className="inner__head container">
        <span className="eyebrow">{t.hours.eyebrow}</span>
        <h1>{p.title}</h1>
        <p>{p.lead}</p>
      </header>
      <div className="container visit">
        <div className="visit__block">
          <h2>{t.hours.eyebrow}</h2>
          <p>{lang === "ar" ? site.hours.ar : site.hours.en}</p>
          <p className="muted">{lang === "ar" ? site.closed.ar : site.closed.en}</p>
        </div>
        <div className="visit__block">
          <h2>{t.hours.lead === "" ? "" : t.nav.visit}</h2>
          <p>{lang === "ar" ? site.address.ar : site.address.en}</p>
          <a className="visit__tel" href={`tel:${site.phone.replace(/\s/g, "")}`} dir="ltr">{site.phone}</a>
        </div>
        <div className="visit__block">
          <h2>{t.cta.title}</h2>
          <a className="btn btn--mint" href={site.whatsapp} target="_blank" rel="noreferrer">{t.cta.button}</a>
          <Contacts className="contacts--row" />
        </div>
      </div>
    </div>
  );
}
