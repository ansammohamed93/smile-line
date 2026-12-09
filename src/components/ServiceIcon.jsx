// One line icon per treatment, all drawn on the same 24px grid and stroked in
// currentColor so the colour comes from the stylesheet.
const tooth =
  "M12 6.1c-1.5 0-2.4-.9-3.8-.9C6.6 5.2 5.4 6.6 5.4 8.3c0 1.9.6 3.4 1.1 5 .5 1.6.7 4.2 1.8 4.2 1.1 0 1-2.3 3.7-2.3s2.6 2.3 3.7 2.3c1.1 0 1.3-2.6 1.8-4.2.5-1.6 1.1-3.1 1.1-5 0-1.7-1.2-3.1-2.8-3.1-1.4 0-2.3.9-3.8.9Z";

const shapes = {
  braces: (
    <>
      <path d={tooth} />
      <path d="M8.4 10.4h7.2" />
      <rect x="10.1" y="9.3" width="1.8" height="2.2" rx=".4" />
      <rect x="12.9" y="9.3" width="1.8" height="2.2" rx=".4" />
    </>
  ),
  implant: (
    <>
      <path d="M9.3 4.1h5.4l-.5 2.7H9.8z" />
      <path d="M12 6.8v9.2" />
      <path d="M10 9.5h4" />
      <path d="M10.3 11.7h3.4" />
      <path d="M10.6 13.9h2.8" />
      <path d="M12 19.6l-1.2-2.6h2.4z" />
    </>
  ),
  sparkle: (
    <>
      <path d={tooth} />
      <path d="M17.7 2.6v3.4" />
      <path d="M16 4.3h3.4" />
      <path d="M20.2 7.8v1.8" />
      <path d="M19.3 8.7h1.8" />
    </>
  ),
  veneer: (
    <>
      <path d={tooth} />
      <path d="M12 8.5c-1 0-1.7-.6-2.6-.6-1.2 0-2 1-2 2.2 0 1.3.4 2.3.7 3.4.3 1 .5 2.7 1.2 2.7.7 0 .6-1.5 2.7-1.5s2 1.5 2.7 1.5c.7 0 .9-1.7 1.2-2.7.3-1.1.7-2.1.7-3.4 0-1.2-.8-2.2-2-2.2-.9 0-1.6.6-2.6.6Z" />
    </>
  ),
  root: (
    <>
      <path d={tooth} />
      <path d="M12 8.7v3.1" />
      <path d="M12 11.8c-.8 1.2-1 2.4-1.2 3.6" />
      <path d="M12 11.8c.8 1.2 1 2.4 1.2 3.6" />
    </>
  ),
  clean: (
    <>
      <path d={tooth} />
      <path d="M17.6 2.7c1.2 1.5 1.9 2.6 1.9 3.6a1.9 1.9 0 1 1-3.8 0c0-1 .7-2.1 1.9-3.6Z" />
    </>
  ),
  child: (
    <>
      <path d={tooth} />
      <path d="M10.1 10.1v.01" />
      <path d="M13.9 10.1v.01" />
      <path d="M10.5 12.3c.9.9 2.1.9 3 0" />
    </>
  ),
  gum: (
    <>
      <path d="M4.4 13.9c0-3.5 3.4-6 7.6-6s7.6 2.5 7.6 6" />
      <path d="M6.6 13.9v2.4a1.3 1.3 0 0 0 2.6 0v-2.4" />
      <path d="M10.7 13.9v2.4a1.3 1.3 0 0 0 2.6 0v-2.4" />
      <path d="M14.8 13.9v2.4a1.3 1.3 0 0 0 2.6 0v-2.4" />
    </>
  ),
};

export default function ServiceIcon({ name }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {shapes[name] || shapes.braces}
    </svg>
  );
}
