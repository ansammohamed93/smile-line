import { useLang } from "../hooks/useLang.jsx";
import ContactIcons from "./ContactIcons.jsx";
import "../styles/contact.css";

export default function ContactCard() {
  const { t } = useLang();
  const c = t.contact;

  return (
    <div className="contactcard">
      <p className="contactcard__lead">{c.whatsappText}</p>
      <ContactIcons />
      <dl className="contactcard__hours-list">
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
      </dl>
    </div>
  );
}
