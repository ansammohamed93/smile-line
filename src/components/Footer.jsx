import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { contact } from "../content/contact-info.js";
import "../styles/footer.css";

export default function Footer() {
  const { t, isAr } = useLang();
  const f = t.footer;
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__col footer__col--brand">
          <strong>{isAr ? t.common.clinicName : t.common.clinicNameEn}</strong>
          <p>{f.about}</p>
        </div>

        <div className="footer__col">
          <h3>{f.linksTitle}</h3>
          <ul>
            <li><Link to="/services">{t.nav.services}</Link></li>
            <li><Link to="/about">{t.nav.about}</Link></li>
            <li><Link to="/testimonials">{t.nav.testimonials}</Link></li>
            <li><Link to="/contact">{t.nav.contact}</Link></li>
          </ul>
        </div>

        <div className="footer__col">
          <h3>{f.contactTitle}</h3>
          <ul>
            <li>{isAr ? contact.address : contact.addressEn}</li>
            <li><a href={contact.phoneHref} dir="ltr">{contact.phone}</a></li>
            <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
          </ul>
        </div>

        <div className="footer__col">
          <h3>{f.hoursTitle}</h3>
          <ul>
            {t.contact.hours.map((h) => (
              <li key={h.days}>
                <span>{h.days}</span>
                <strong dir="auto">{h.time}</strong>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <span>© {year} {isAr ? t.common.clinicName : t.common.clinicNameEn}. {f.rights}</span>
        <span>{f.credit.replace("{name}", "Ansam Mohamed")}</span>
      </div>
    </footer>
  );
}
