import { Link } from 'react-router-dom';
import { MapPin, Mail } from 'lucide-react';
import './Footer.css';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span className="footer-logo-mark">
                <MapPin size={18} strokeWidth={2.5} />
              </span>
              <span>Civic<span>Track</span></span>
            </Link>
            <p>
              A local issue reporting and management platform that helps
              citizens and city teams fix problems together.
            </p>
          </div>

          <nav aria-label="Explore">
            <h4>Explore</h4>
            <ul>
              <li><Link to="/#how-it-works">How It Works</Link></li>
              <li><Link to="/explore">Explore Issues</Link></li>
              <li><Link to="/#why-civictrack">Why CivicTrack</Link></li>
            </ul>
          </nav>

          <nav aria-label="Account">
            <h4>Get involved</h4>
            <ul>
              <li><Link to="/login">Login</Link></li>
              <li><Link to="/signup">Create an account</Link></li>
              <li><Link to="/report">Report an Issue</Link></li>
            </ul>
          </nav>

          <div>
            <h4>Contact</h4>
            <ul>
              <li>
                <a href="mailto:hello@civictrack.example">
                  <Mail size={16} /> hello@civictrack.example
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {year} CivicTrack. A college project.</p>
          <p>Statistics shown on this page are sample data.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
