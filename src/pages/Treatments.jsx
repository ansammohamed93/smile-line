import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import { TREATMENTS, SECTIONS } from "../content/treatments.js";
import { SCENES } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";

export default function Treatments() {
  const { t } = useLang();
  const p = t.pages.treatments;
  const c = t.treatments;
  usePageTitle(p.title);

  return (
    <div className="inner">
      <header className="inner__head container">
        <span className="eyebrow">{c.eyebrow}</span>
        <h1>{p.title}</h1>
        <p>{p.lead}</p>
      </header>

      <div className="container">
        {SECTIONS.map((sec) => {
          const list = TREATMENTS.filter((x) => x.section === sec);
          if (!list.length) return null;
          return (
            <section className="group" key={sec}>
              <h2 className="group__title">{c.sections[sec]}</h2>
              <ul className="group__list">
                {list.map((item, i) => (
                  <Reveal as="li" key={item.id} delay={i * 60}>
                    <Link className="row" to={`/treatments/${item.id}`}>
                      <img src={SCENES[item.photo]} alt="" loading="lazy" />
                      <span className="row__name">{c.items[item.id].name}</span>
                      <span className="row__blurb">{c.items[item.id].blurb}</span>
                      <span className="row__meta">
                        {c.from} {item.from.toLocaleString("en-US")} {c.egp} · {item.minutes} {c.minutes}
                      </span>
                    </Link>
                  </Reveal>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
