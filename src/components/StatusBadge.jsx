import { STATUS_LABELS } from '../lib/issueCategories';
import './StatusBadge.css';

function StatusBadge({ status }) {
  return (
    <span className={`status-badge status-${status}`}>
      {STATUS_LABELS[status] ?? status}
    </span>
  );
}

export default StatusBadge;
