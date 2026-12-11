import { Link } from "react-router-dom";
import ScrollStage from "../motion/ScrollStage.jsx";
import { HERO_SHOTS } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";
import { site } from "../content/site.js";

// الهيرو: صورة كاملة الشاشة، الكاميرا بتتحرك جواها مع السكرول، وتلات لقطات
// بتتبدل فوق بعض.
export default function Hero() {
  const { t, lang } = useLang();
  const h = t.hero;
  return (
    <ScrollStage className="hero" height={320} label={h.title}>
      <div className="hero__shots">
        {HERO_SHOTS.map((src, i) => (
          <figure className={`hero__shot hero__shot--${i}`} key={src}>
            <img src={src} alt="" fetchPriority={i === 0 ? "high" : "low"} decoding="async" />
          </figure>
        ))}
        <div className="hero__veil" />
      </div>

      <div className="hero__copy">
        <p className="hero__kicker">{h.kicker}</p>
        <h1 className="hero__title">
          <span>{lang === "ar" ? site.brandAr : site.brand}</span>
        </h1>
        <p className="hero__line">{h.line}</p>
        <div className="hero__actions">
          <a className="btn btn--mint" href={site.contact.whatsapp} target="_blank" rel="noreferrer">{h.cta}</a>
          <Link className="btn btn--ghost btn--light" to="/treatments">{h.ctaSecond}</Link>
        </div>
      </div>

      <ol className="hero__rail" aria-hidden="true">
        {h.shots.map((cap, i) => (
          <li className={`hero__rail-item hero__rail-item--${i}`} key={cap}>
            <span className="hero__rail-num">{String(i + 1).padStart(2, "0")}</span>
            <span className="hero__rail-line" />
            <span className="hero__rail-cap">{cap}</span>
          </li>
        ))}
      </ol>

      <div className="hero__cue" aria-hidden="true">
        <span>{h.scroll}</span>
        <i />
      </div>
    </ScrollStage>
  );
}
