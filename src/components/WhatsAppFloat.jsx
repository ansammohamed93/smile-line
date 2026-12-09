import { useLang } from "../hooks/useLang.jsx";
import { contact } from "../content/contact-info.js";
import "../styles/chrome.css";

export default function WhatsAppFloat() {
  const { t } = useLang();
  return (
    <a
      className="wa-float"
      href={contact.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.common.whatsapp}
    >
      <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.4A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.2 1.2-1.7 1.2-.5.1-1 .1-1.6-.1a11 11 0 0 1-3.4-1.9 12 12 0 0 1-2.4-3c-.2-.5-.4-1.1-.2-1.6.1-.4.6-1 .9-1.2.2-.2.5-.2.7-.2h.5c.2 0 .4 0 .6.4l.7 1.7c.1.2 0 .4-.1.6l-.4.5c-.1.2-.3.3-.1.6.5.9 1.1 1.6 1.9 2.1.3.2.5.2.7 0l.6-.7c.2-.2.4-.2.6-.1l1.6.8c.2.1.4.2.4.4 0 .2 0 .8-.1 1Z" />
      </svg>
    </a>
  );
}
