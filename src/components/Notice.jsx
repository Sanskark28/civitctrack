import { useEffect } from 'react';
import { Construction, X } from 'lucide-react';
import './Notice.css';

function Notice({ notice, onClose }) {
  useEffect(() => {
    if (!notice) return undefined;
    const timer = setTimeout(onClose, 4500);
    return () => clearTimeout(timer);
  }, [notice, onClose]);

  if (!notice) return null;

  return (
    <div className="notice" role="status" aria-live="polite">
      <span className="notice-icon">
        <Construction size={18} />
      </span>
      <p>{notice.message}</p>
      <button className="notice-close" onClick={onClose} aria-label="Dismiss message">
        <X size={16} />
      </button>
    </div>
  );
}

export default Notice;
