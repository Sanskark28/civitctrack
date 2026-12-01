import { Link } from 'react-router-dom';
import { ArrowRight, Search, CheckCircle2, Clock, ShieldCheck } from 'lucide-react';
import HeroIllustration from './HeroIllustration';
import './Hero.css';

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-inner">
        <div className="hero-content">
          <span className="hero-badge">
            <span className="hero-badge-dot" />
            Local issue reporting, made simple
          </span>

          <h1 className="hero-title">
            Your City. Your Voice. <span>Your Civic Impact.</span>
          </h1>

          <p className="hero-text">
            Spotted a pothole, overflowing garbage, a broken streetlight or a
            water leak? Report it in minutes, follow its progress in real time
            and hold the system accountable until it is fixed.
          </p>

          <div className="hero-buttons">
            <Link to="/report" className="btn btn-accent btn-lg">
              Report an Issue
              <ArrowRight size={18} />
            </Link>
            <Link to="/explore" className="btn btn-outline btn-lg">
              <Search size={18} />
              Explore Issues
            </Link>
          </div>

          <ul className="hero-points">
            <li><CheckCircle2 size={18} /> Free for citizens</li>
            <li><Clock size={18} /> Real-time status updates</li>
            <li><ShieldCheck size={18} /> Transparent resolution</li>
          </ul>
        </div>

        <div className="hero-visual">
          <HeroIllustration />
        </div>
      </div>
    </section>
  );
}

export default Hero;
