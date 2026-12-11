import Reveal from "../components/Reveal.jsx";
import { useLang } from "../hooks/useLang.jsx";

export default function Steps() {
  const { t } = useLang();
  const c = t.steps;
  return (
    <section className="steps section">
      <div className="container">
        <span className="eyebrow">{c.eyebrow}</span>
        <h2 className="steps__title">{c.title}</h2>
        <ol className="steps__list">
          {c.items.map((s, i) => (
            <Reveal as="li" className="steps__item" key={s.t} delay={i * 100}>
              <span className="steps__num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
