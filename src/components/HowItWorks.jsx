import { Camera, ClipboardCheck, Activity, BadgeCheck } from 'lucide-react';
import './HowItWorks.css';

const STEPS = [
  {
    icon: Camera,
    title: 'Report an issue',
    text: 'Describe the problem, add a photo and pin the location on the map.',
  },
  {
    icon: ClipboardCheck,
    title: 'Authorities review it',
    text: 'The right city department receives your report and verifies it.',
  },
  {
    icon: Activity,
    title: 'Track its progress',
    text: 'Follow every status change from submitted to in progress.',
  },
  {
    icon: BadgeCheck,
    title: 'See it resolved',
    text: 'Get notified when the work is done and confirm the fix.',
  },
];

function HowItWorks() {
  return (
    <section id="how-it-works" className="section how">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">How CivicTrack works</h2>
          <p className="section-subtitle">
            From spotting a problem to seeing it fixed, in four simple steps.
          </p>
        </div>

        <ol className="how-grid">
          {STEPS.map(({ icon: Icon, title, text }, index) => (
            <li key={title} className="how-card">
              <span className="how-number">{index + 1}</span>
              <span className="how-icon">
                <Icon size={26} />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default HowItWorks;
