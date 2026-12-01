import { FileText, CheckCircle2, Users, TrendingUp } from 'lucide-react';
import './Stats.css';

const STATS = [
  { icon: FileText, value: '12,480', label: 'Issues Reported' },
  { icon: CheckCircle2, value: '9,316', label: 'Issues Resolved' },
  { icon: Users, value: '4,250', label: 'Active Citizens' },
  { icon: TrendingUp, value: '74.7%', label: 'Resolution Rate' },
];

function Stats() {
  return (
    <section id="stats" className="stats">
      <div className="container">
        <ul className="stats-grid">
          {STATS.map(({ icon: Icon, value, label }) => (
            <li key={label} className="stat-card">
              <span className="stat-icon">
                <Icon size={22} />
              </span>
              <strong className="stat-value">{value}</strong>
              <span className="stat-label">{label}</span>
            </li>
          ))}
        </ul>
        <p className="stats-note">Sample data for demonstration purposes only.</p>
      </div>
    </section>
  );
}

export default Stats;
