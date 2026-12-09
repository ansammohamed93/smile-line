import { useReveal } from "../hooks/useReveal.js";
import { useCountUp } from "../hooks/useCountUp.js";
import "../styles/stats.css";

function Stat({ value, label, active }) {
  const shown = useCountUp(value, active);
  return (
    <li className="stats__item">
      <strong dir="ltr">{shown}</strong>
      <span>{label}</span>
    </li>
  );
}

export default function Stats({ items }) {
  // any part of the row counts, so a stat half in view is never sitting at zero
  const [ref, visible] = useReveal({ threshold: 0 });
  return (
    <ul className="stats" ref={ref}>
      {items.map((s) => (
        <Stat key={s.label} value={s.value} label={s.label} active={visible} />
      ))}
    </ul>
  );
}
