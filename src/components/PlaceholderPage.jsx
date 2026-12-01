import { Link } from 'react-router-dom';
import { Construction, ArrowLeft } from 'lucide-react';
import './PlaceholderPage.css';

function PlaceholderPage({ title, description, phase }) {
  return (
    <section className="placeholder">
      <div className="container placeholder-inner">
        <span className="placeholder-icon">
          <Construction size={30} />
        </span>
        <h1>{title}</h1>
        <p>{description}</p>
        <span className="placeholder-phase">{phase}</span>
        <Link to="/" className="btn btn-primary">
          <ArrowLeft size={18} />
          Back to home
        </Link>
      </div>
    </section>
  );
}

export default PlaceholderPage;
