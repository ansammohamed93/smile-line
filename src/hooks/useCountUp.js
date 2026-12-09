import { useEffect, useState } from "react";

// Counts a value up once, when it first becomes visible. Values like "12+" and
// "4,500+" keep their prefix and suffix.
export function useCountUp(raw, active, duration = 1100) {
  const [value, setValue] = useState(() => (active ? raw : "0"));

  useEffect(() => {
    if (!active) return;
    const match = String(raw).match(/^([^\d]*)([\d.,]+)(.*)$/);
    if (!match) {
      setValue(raw);
      return;
    }
    const [, prefix, digits, suffix] = match;
    const target = Number(digits.replace(/,/g, ""));
    if (!Number.isFinite(target) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(raw);
      return;
    }
    const grouped = digits.includes(",");
    // keep the decimal places the value was written with, so 4.9 lands on 4.9
    const decimals = (digits.split(".")[1] || "").length;
    const format = (n) =>
      grouped
        ? n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
        : n.toFixed(decimals);
    let frame = 0;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(prefix + format(target * eased) + suffix);
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, raw, duration]);

  return value;
}
