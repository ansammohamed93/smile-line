import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import Contacts from "./Contacts.jsx";
import { site } from "../content/site.js";

export default function Footer() {
  const { t, lang } = useLang();
  const links = [
    ["/treatments", t.nav.treatments],
    ["/clinic", t.nav.clinic],
    ["/reviews", t.nav.reviews],
    ["/visit", t.nav.visit],
  ];
  return (
    <footer className="ft">
      <div className="container ft__in">
        <div className="ft__top">
          <div className="ft__brand">
            <span className="ft__name">{lang === "ar" ? site.brandAr : site.brand}</span>
            <span className="ft__area">{lang === "ar" ? site.area.ar : site.area.en}</span>
          </div>
          <nav className="ft__nav" aria-label={t.nav.home}>
            {links.map(([to, label]) => (
              <Link key={to} to={to}>{label}</Link>
            ))}
          </nav>
          <Contacts className="contacts--ft" />
        </div>
        <div className="ft__bottom">
          <span>{t.footer.rights}</span>
          <a href={`tel:${site.phone.replace(/\s/g, "")}`} dir="ltr">{site.phone}</a>
        </div>
      </div>
    </footer>
  );
}
