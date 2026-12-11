import { useState } from "react";
import { useLang } from "../hooks/useLang.jsx";

export default function Faq() {
  const { t } = useLang();
  const c = t.faq;
  const [open, setOpen] = useState(0);
  return (
    <section className="faq section">
      <div className="container faq__in">
        <div className="faq__head">
          <span className="eyebrow">{c.eyebrow}</span>
          <h2>{c.title}</h2>
        </div>
        <ul className="faq__list">
          {c.items.map((item, i) => (
            <li className={`faq__item ${open === i ? "is-open" : ""}`} key={item.q}>
              <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                <span>{item.q}</span>
                <i aria-hidden="true" />
              </button>
              <div className="faq__a"><p>{item.a}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
