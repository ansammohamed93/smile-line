import Reveal from "../components/Reveal.jsx";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";

const EXTRA = {
  ar: [
    { q: "التبييض فرق كتير، ومحستش بأي حاجة.", n: "نور" },
    { q: "الزرع خلص في زيارتين، ومتابعة بعدها.", n: "خالد" },
    { q: "الاستقبال بيعرف المواعيد، مفيش استنى.", n: "هدى" },
  ],
  en: [
    { q: "The whitening made a real difference, no pain.", n: "Nour" },
    { q: "The implant took two visits, then follow-up.", n: "Khaled" },
    { q: "Reception knows the schedule. No waiting.", n: "Hoda" },
  ],
};

export default function Reviews() {
  const { t, lang } = useLang();
  const p = t.pages.reviews;
  usePageTitle(p.title);
  const items = [...t.reviews.items, ...(EXTRA[lang] || EXTRA.ar)];
  return (
    <div className="inner">
      <header className="inner__head container">
        <span className="eyebrow">{t.reviews.eyebrow}</span>
        <h1>{p.title}</h1>
        <p>{p.lead}</p>
      </header>
      <div className="container">
        <ul className="rev__list rev__list--page">
          {items.map((r, i) => (
            <Reveal as="li" className="rev__item" key={r.n} delay={i * 60}>
              <blockquote>“{r.q}”</blockquote>
              <footer><span className="rev__n">{r.n}</span><span className="rev__role">{t.reviews.role}</span></footer>
            </Reveal>
          ))}
        </ul>
      </div>
    </div>
  );
}
