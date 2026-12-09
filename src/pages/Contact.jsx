import Reveal from "../components/Reveal.jsx";
import ContactCard from "../components/ContactCard.jsx";
import DrawLine from "../components/DrawLine.jsx";
import { useLang } from "../hooks/useLang.jsx";

export default function Contact() {
  const { t } = useLang();
  return (
    <section className="page">
      <div className="container">
        <Reveal className="page__head">
          <span className="eyebrow">{t.contact.eyebrow}</span>
          <h1>{t.contact.title}</h1>
          <DrawLine className="section__rule" />
        </Reveal>
        <Reveal>
          <ContactCard />
        </Reveal>
      </div>
    </section>
  );
}
