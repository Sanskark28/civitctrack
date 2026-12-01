import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './CallToAction.css';

function CallToAction() {
  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-box">
          <h2>Ready to improve your neighbourhood?</h2>
          <p>Report your first issue and help make your city better for everyone.</p>
          <Link to="/report" className="btn btn-accent btn-lg">
            Report an Issue
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default CallToAction;
