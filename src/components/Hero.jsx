import { Link } from "react-router-dom";
import { useEffect, useRef } from "react";
import { useLang } from "../hooks/useLang.jsx";
import { contact } from "../content/contact-info.js";
import DrawLine from "./DrawLine.jsx";
import Stats from "./Stats.jsx";
import BeforeAfter from "./BeforeAfter.jsx";
import "../styles/hero.css";

export default function Hero({ images }) {
  const { t } = useLang();
  const h = t.hero;
  const bandRef = useRef(null);

  // The photo band drifts at its own pace. Small offset, no theatre.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const node = bandRef.current;
        if (!node) return;
        const y = node.getBoundingClientRect().top;
        const offset = Math.max(-26, Math.min(26, (y - window.innerHeight * 0.5) * -0.06));
        node.style.setProperty("--band-y", `${offset}px`);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="hero">
      <div className="hero__glow" aria-hidden="true" />
      <div className="container hero__inner">
        <span className="badge">
          <i aria-hidden="true" />
          {h.badge}
        </span>

        <h1 className="hero__title">
          {h.title} <em className="hero__accent">{h.titleAccent}<DrawLine className="hero__underline" /></em>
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

        <div className="hero__band" ref={bandRef}>
          <BeforeAfter
            before={images.before}
            after={images.after}
            alt={h.imageAlt}
            beforeLabel={t.common.beforeAfter.before}
            afterLabel={t.common.beforeAfter.after}
          />
        </div>
        <p className="hero__band-caption">{h.bandCaption}</p>

        <div className="hero__stats">
          <Stats items={h.stats} />
        </div>
      </div>
    </section>
  );
}
