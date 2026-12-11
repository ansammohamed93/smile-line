import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import { useLang } from "../hooks/useLang.jsx";

export default function Reviews() {
  const { t } = useLang();
  const c = t.reviews;
  return (
    <section className="rev section">
      <div className="container">
        <div className="rev__head">
          <span className="eyebrow">{c.eyebrow}</span>
          <h2 className="rev__title">{c.title}</h2>
        </div>
        <ul className="rev__list">
          {c.items.map((r, i) => (
            <Reveal as="li" className="rev__item" key={r.n} delay={i * 90}>
              <blockquote>“{r.q}”</blockquote>
              <footer>
                <span className="rev__n">{r.n}</span>
                <span className="rev__role">{c.role}</span>
              </footer>
            </Reveal>
          ))}
        </ul>
        <Link className="morelink" to="/reviews"><i />{c.all}</Link>
      </div>
    </section>
  );
}
