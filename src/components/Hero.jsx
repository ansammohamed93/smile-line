import { Link } from "react-router-dom";
import { useRef } from "react";
import { useLang } from "../hooks/useLang.jsx";
import { useTheme } from "../hooks/useTheme.jsx";
import { contact } from "../content/contact-info.js";
import HeroStage from "./HeroStage.jsx";
import DrawLine from "./DrawLine.jsx";
import BeforeAfter from "./BeforeAfter.jsx";
import "../styles/hero.css";

export default function Hero({ images }) {
  const { t, isAr } = useLang();
  const { isDark } = useTheme();
  const h = t.hero;
  const sectionRef = useRef(null);

  return (
    <>
      <section className="hero" ref={sectionRef}>
        <div className="hero__sticky">
          <HeroStage sectionRef={sectionRef} dark={isDark} mirror={isAr} poster={images.after} />

          <div className="hero__copy">
            <div className="container hero__copy-in">
              <span className="badge">
                <i aria-hidden="true" />
                {h.badge}
              </span>

              <h1 className="hero__title">
                {h.title}{" "}
                <em className="hero__accent">
                  {h.titleAccent}
                  <DrawLine className="hero__underline" />
                </em>
              </h1>

              <p className="hero__text">{h.text}</p>

              <div className="hero__actions">
                <Link to="/contact" className="btn btn--primary btn--lg">
                  {h.primaryCta}
                  <span className="btn__arrow" aria-hidden="true">←</span>
                </Link>
                <a className="btn btn--ghost btn--lg" href={contact.whatsapp} target="_blank" rel="noopener noreferrer">
                  {h.secondaryCta}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="hero-band">
        <div className="container">
          <BeforeAfter
            before={images.before}
            after={images.after}
            alt={h.imageAlt}
            beforeLabel={t.common.beforeAfter.before}
            afterLabel={t.common.beforeAfter.after}
          />
          <p className="hero__band-caption">{h.bandCaption}</p>
        </div>
      </section>
    </>
  );
}
