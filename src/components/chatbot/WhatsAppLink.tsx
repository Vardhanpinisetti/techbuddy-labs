import { useState } from "react";
import { whatsapp } from "../../contactConfig";
import "./whatsapp.css";

function isMobileDevice() {
  // iPadOS can report a desktop Mac user agent.
  return (
    /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1)
  );
}

export default function WhatsAppLink() {
  const [dismissed, setDismissed] = useState(false);
  return (
    <a
      className="wa-link"
      href={isMobileDevice() ? whatsapp.mobile : whatsapp.desktop}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      aria-describedby="wa-description"
      onFocus={() => setDismissed(false)}
      onMouseEnter={() => setDismissed(false)}
      onKeyDown={(event) => {
        if (event.key === "Escape") setDismissed(true);
      }}
    >
      <span className="wa-icon" aria-hidden="true" />
      <span id="wa-description" className="sr-only">
        Demo link. Opens WhatsApp in a new tab without selecting a contact.
      </span>
      {!dismissed && (
        <span className="wa-tooltip" aria-hidden="true">
          Chat with us on WhatsApp
        </span>
      )}
    </a>
  );
}
