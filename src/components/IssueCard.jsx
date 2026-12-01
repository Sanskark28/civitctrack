import { Link } from 'react-router-dom';
import { MapPin, ImageOff } from 'lucide-react';
import StatusBadge from './StatusBadge';
import { categoryLabel, formatDate } from '../lib/issueCategories';
import './IssueCard.css';

function IssueCard({ issue }) {
  return (
    <Link to={`/issues/${issue.id}`} className="issue-card">
      <div className="issue-card-media">
        {issue.photo_url ? (
          <img src={issue.photo_url} alt="" loading="lazy" />
        ) : (
          <span className="issue-card-placeholder">
            <ImageOff size={28} />
            No photo
          </span>
        )}
        <span className="issue-card-badge">
          <StatusBadge status={issue.status} />
        </span>
      </div>

      <div className="issue-card-body">
        <span className="issue-card-category">{categoryLabel(issue.category)}</span>
        <h3>{issue.title}</h3>
        <p className="issue-card-place">
          <MapPin size={14} />
          <span>{issue.address}</span>
        </p>
        <p className="issue-card-date">Reported {formatDate(issue.created_at)}</p>
      </div>
    </Link>
  );
}

export default IssueCard;
