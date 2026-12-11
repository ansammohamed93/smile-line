import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { useTheme } from "../hooks/useTheme.jsx";
import { useScrolled } from "../hooks/useScrolled.js";
import { site } from "../content/site.js";

export default function Header() {
  const { t, toggle, lang } = useLang();
  const { isDark, toggle: toggleTheme } = useTheme();
  const scrolled = useScrolled(30);
  const { pathname } = useLocation();
  const solid = scrolled || pathname !== "/";
  const [open, setOpen] = useState(false);

  const links = [
    ["/", t.nav.home],
    ["/treatments", t.nav.treatments],
    ["/clinic", t.nav.clinic],
    ["/reviews", t.nav.reviews],
    ["/visit", t.nav.visit],
  ];

  return (
    <header className={`hd ${solid ? "is-solid" : ""} ${open ? "is-open" : ""}`}>
      <div className="hd__bar">
        <Link className="hd__brand" to="/" onClick={() => setOpen(false)}>
          <span className="hd__mark" aria-hidden="true" />
          <span className="hd__name">{lang === "ar" ? site.brandAr : site.brand}</span>
        </Link>

        <nav className="hd__nav" aria-label={t.nav.home}>
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === "/"} onClick={() => setOpen(false)}>
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="hd__tools">
          <button className="hd__icon" onClick={toggle} aria-label={t.ui.lang}>{t.ui.lang}</button>
          <button className="hd__icon hd__icon--theme" onClick={toggleTheme} aria-label={t.ui.theme}>
            {isDark ? "☾" : "☀"}
          </button>
          <a className="btn btn--mint btn--sm hd__book" href={site.contact.whatsapp} target="_blank" rel="noreferrer">{t.ui.book}</a>
          <button className="hd__burger" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="menu">
            <i /><i />
          </button>
        </div>
      </div>
      <div className="hd__panel">
        {links.map(([to, label]) => (
          <NavLink key={to} to={to} end={to === "/"} onClick={() => setOpen(false)}>{label}</NavLink>
        ))}
      </div>
    </header>
  );
}
