import { useLang } from "../hooks/useLang.jsx";
import { contact } from "../content/contact-info.js";
import "../styles/contact.css";

export default function ContactCard() {
  const { t, isAr } = useLang();
  const c = t.contact;

  return (
    <div className="contactcard">
      <dl>
        <div>
          <dt>{c.addressTitle}</dt>
          <dd>{isAr ? contact.address : contact.addressEn}</dd>
        </div>
        <div>
          <dt>{c.phoneTitle}</dt>
          <dd><a href={contact.phoneHref} dir="ltr">{contact.phone}</a></dd>
        </div>
        <div>
          <dt>{c.hoursTitle}</dt>
          <dd>
            {c.hours.map((h) => (
              <span key={h.days} className="contactcard__hours">
                <span>{h.days}</span>
                <strong dir="auto">{h.time}</strong>
              </span>
            ))}
          </dd>
        </div>
        <div>
          <dt>{c.whatsappTitle}</dt>
          <dd>{c.whatsappText}</dd>
        </div>
      </dl>

      <div className="contactcard__actions">
        <a className="btn btn--primary" href={contact.whatsapp} target="_blank" rel="noopener noreferrer">
          {t.common.whatsapp}
        </a>
        <a className="btn btn--ghost" href={contact.mapUrl} target="_blank" rel="noopener noreferrer">
          {c.mapCta}
        </a>
      </div>
    </div>
  );
}
