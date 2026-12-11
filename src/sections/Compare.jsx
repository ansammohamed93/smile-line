import { useCallback, useRef, useState } from "react";
import Reveal from "../components/Reveal.jsx";
import { SCENES } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";

// السكشن المميز: صورتين فوق بعض، والخط اللي في النص بيفتح الصورة التانية.
export default function Compare() {
  const { t } = useLang();
  const c = t.compare;
  const box = useRef(null);
  const [split, setSplit] = useState(52);
  const [dragging, setDragging] = useState(false);

  const move = useCallback((clientX) => {
    const el = box.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const p = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.min(94, Math.max(6, p)));
  }, []);

  return (
    <section className="cmp section">
      <div className="container cmp__head">
        <span className="eyebrow">{c.eyebrow}</span>
        <h2 className="cmp__title">{c.title}</h2>
        <p className="cmp__lead">{c.lead}</p>
      </div>

      <Reveal className="cmp__wrap" y={40}>
        <div
          className={`cmp__box ${dragging ? "is-drag" : ""}`}
          ref={box}
          style={{ "--split": `${split}%` }}
          onPointerDown={(e) => { setDragging(true); e.currentTarget.setPointerCapture(e.pointerId); move(e.clientX); }}
          onPointerMove={(e) => { if (dragging) move(e.clientX); }}
          onPointerUp={() => setDragging(false)}
          onPointerCancel={() => setDragging(false)}
        >
          <img className="cmp__img cmp__img--after" src={SCENES.smileB} alt={c.after} loading="lazy" />
          <div className="cmp__clip">
            <img className="cmp__img" src={SCENES.smileA} alt={c.before} loading="lazy" />
          </div>
          <span className="cmp__tag cmp__tag--before">{c.before}</span>
          <span className="cmp__tag cmp__tag--after">{c.after}</span>
          <div className="cmp__line" aria-hidden="true">
            <span className="cmp__knob"><i /><i /></span>
          </div>
        </div>
        <p className="cmp__hint">{c.hint}</p>
      </Reveal>
    </section>
  );
}
