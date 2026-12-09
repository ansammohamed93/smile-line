import { useDragLine } from "../hooks/useDragLine.js";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/beforeafter.css";

// The line becomes the handle: drag it and the photo resolves from the plain
// side to the treated side. Keyboard arrows move it too, in the right direction
// for each language.
export default function BeforeAfter({ before, after, beforeLabel, afterLabel, alt }) {
  const { dir } = useLang();
  const { value, dragging, trackRef, handleProps } = useDragLine(58);

  return (
    <div className={`beforeafter ${dragging ? "is-dragging" : ""}`} dir={dir}>
      <div className="beforeafter__frame" ref={trackRef} onPointerDown={handleProps.onPointerDown}>
        <img className="beforeafter__img" src={before} alt={alt} loading="lazy" />
        <div
          className="beforeafter__after"
          style={{ clipPath: dir === "rtl" ? `inset(0 ${value}% 0 0)` : `inset(0 0 0 ${value}%)` }}
        >
          <img className="beforeafter__img" src={after} alt="" loading="lazy" />
        </div>

        <span className="beforeafter__tag beforeafter__tag--before">{beforeLabel}</span>
        <span className="beforeafter__tag beforeafter__tag--after">{afterLabel}</span>

        <div
          className="beforeafter__handle"
          style={{ insetInlineStart: `${value}%` }}
          aria-label={`${beforeLabel} / ${afterLabel}`}
          {...handleProps}
        >
          <span className="beforeafter__knob" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 6 3 12l6 6M15 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
}
