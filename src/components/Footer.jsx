import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <Link className="brand footer-brand" to="/">
          <strong>Mabele.</strong>
          <small>Full stack developer</small>
        </Link>
        <p>© 2026 Erick Mabele. All rights reserved.</p>
        <div className="social-links" aria-label="Social links">
          <a href="https://github.com/workspacemabele22-tech" target="_blank" rel="noreferrer" aria-label="GitHub">GH</a>
          <a href="https://wa.me/254798257057" target="_blank" rel="noreferrer" aria-label="WhatsApp">WA</a>
        </div>
      </div>
    </footer>
  );
}
