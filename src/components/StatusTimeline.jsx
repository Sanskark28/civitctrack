import { CircleX } from 'lucide-react';
import { STATUS_LABELS } from '../lib/issueCategories';
import './StatusTimeline.css';

const STEPS = ['submitted', 'under_review', 'in_progress', 'resolved'];

function StatusTimeline({ status }) {
  if (status === 'rejected') {
    return (
      <div className="timeline-rejected">
        <CircleX size={20} />
        <span>This report was reviewed and rejected by the authorities.</span>
      </div>
    );
  }

  const current = STEPS.indexOf(status);

  return (
    <ol className="timeline">
      {STEPS.map((step, index) => {
        const state = index < current ? 'done' : index === current ? 'current' : 'todo';
        return (
          <li key={step} className={`timeline-step timeline-${state}`}>
            <span className="timeline-dot" />
            <span className="timeline-label">{STATUS_LABELS[step]}</span>
          </li>
        );
      })}
    </ol>
  );
}

export default StatusTimeline;
