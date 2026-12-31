import { useEffect, useRef, useState } from "react";

export default function WhatsAppButton() {
  const [open, setOpen] = useState(false);
  const widgetRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    const closeOnOutsideClick = (event) => {
      if (!widgetRef.current?.contains(event.target)) setOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <div className="whatsapp-widget" ref={widgetRef}>
      {open && (
        <section className="whatsapp-panel" aria-label="WhatsApp chat">
          <div className="whatsapp-panel-header">
            <span className="whatsapp-mini-icon" aria-hidden="true">
              <svg viewBox="0 0 32 32"><path d="M16.02 3.2A12.78 12.78 0 0 0 5.15 22.52L3.2 28.8l6.43-1.91A12.8 12.8 0 1 0 16.02 3.2Zm7.5 18.2c-.32.9-1.87 1.72-2.56 1.83-.66.1-1.49.15-2.4-.15-.55-.18-1.27-.41-2.18-.81-3.84-1.66-6.34-5.58-6.53-5.84-.19-.26-1.56-2.08-1.56-3.97 0-1.89.99-2.81 1.35-3.2.35-.38.77-.48 1.02-.48h.74c.24 0 .56-.09.88.67.32.77 1.09 2.66 1.18 2.85.1.19.16.42.03.68-.13.26-.19.42-.38.65-.19.23-.4.51-.57.68-.19.19-.39.39-.17.77.23.38 1 1.65 2.15 2.67 1.48 1.32 2.72 1.73 3.11 1.92.38.19.61.16.84-.1.23-.26.97-1.13 1.23-1.52.26-.38.52-.32.87-.19.35.13 2.24 1.06 2.63 1.25.38.19.64.29.73.45.1.16.1.93-.22 1.83Z" /></svg>
            </span>
            <div>
              <strong>Mabele</strong>
              <span>Typically replies within a few hours</span>
            </div>
            <button type="button" className="whatsapp-close" aria-label="Close chat" onClick={() => setOpen(false)}>×</button>
          </div>
          <div className="whatsapp-panel-body">
            <p>Hello! How can we help you today?</p>
            <a
              href="https://wa.me/254798257057?text=Hi%20Mabele%2C%20I%20saw%20your%20portfolio"
              target="_blank"
              rel="noopener noreferrer"
            >
              Start Chat <span>→</span>
            </a>
          </div>
        </section>
      )}
      <button
        type="button"
        className="whatsapp-button"
        aria-label={open ? "Close WhatsApp chat" : "Chat on WhatsApp"}
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
      >
        {open ? (
          <span className="whatsapp-close-icon" aria-hidden="true">×</span>
        ) : (
          <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16.02 3.2A12.78 12.78 0 0 0 5.15 22.52L3.2 28.8l6.43-1.91A12.8 12.8 0 1 0 16.02 3.2Zm7.5 18.2c-.32.9-1.87 1.72-2.56 1.83-.66.1-1.49.15-2.4-.15-.55-.18-1.27-.41-2.18-.81-3.84-1.66-6.34-5.58-6.53-5.84-.19-.26-1.56-2.08-1.56-3.97 0-1.89.99-2.81 1.35-3.2.35-.38.77-.48 1.02-.48h.74c.24 0 .56-.09.88.67.32.77 1.09 2.66 1.18 2.85.1.19.16.42.03.68-.13.26-.19.42-.38.65-.19.23-.4.51-.57.68-.19.19-.39.39-.17.77.23.38 1 1.65 2.15 2.67 1.48 1.32 2.72 1.73 3.11 1.92.38.19.61.16.84-.1.23-.26.97-1.13 1.23-1.52.26-.38.52-.32.87-.19.35.13 2.24 1.06 2.63 1.25.38.19.64.29.73.45.1.16.1.93-.22 1.83Z" /></svg>
        )}
      </button>
    </div>
  );
}
