import { Eye, Scale, HeartHandshake } from 'lucide-react';
import './WhyCivicTrack.css';

const REASONS = [
  {
    icon: Eye,
    title: 'Transparency',
    text: 'Every report has a public status, so nobody has to wonder whether it was seen.',
  },
  {
    icon: Scale,
    title: 'Accountability',
    text: 'Clear timelines and visible updates help authorities answer for what they promise.',
  },
  {
    icon: HeartHandshake,
    title: 'Community participation',
    text: 'Neighbours can back each other’s reports, so the most urgent problems rise to the top.',
  },
];

function WhyCivicTrack() {
  return (
    <section id="why-civictrack" className="section why">
      <div className="container why-inner">
        <div className="why-intro">
          <h2 className="section-title">Why CivicTrack?</h2>
          <p className="section-subtitle">
            Civic problems often go unfixed because nobody can see who is
            responsible. CivicTrack puts citizens and city teams on the same
            page, from the first report to the final repair.
          </p>
        </div>

        <ul className="why-list">
          {REASONS.map(({ icon: Icon, title, text }) => (
            <li key={title} className="why-card">
              <span className="why-icon">
                <Icon size={24} />
              </span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default WhyCivicTrack;
