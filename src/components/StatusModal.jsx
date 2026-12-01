import { useEffect, useState } from 'react';
import { X, CircleAlert } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import { STATUS_LABELS } from '../lib/issueCategories';
import './StatusModal.css';

function StatusModal({ issue, onClose, onSaved }) {
  const [status, setStatus] = useState(issue.status);
  const [note, setNote] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === issue.status && !note.trim()) {
      setError('Choose a different status or add a note.');
      return;
    }

    setSaving(true);
    setError('');
    const { error: rpcError } = await supabase.rpc('update_issue_status', {
      p_issue_id: issue.id,
      p_status: status,
      p_note: note.trim() || null,
    });
    setSaving(false);

    if (rpcError) {
      setError(rpcError.message);
      return;
    }
    onSaved(issue.id, status);
  };

  return (
    <div className="modal-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-head">
          <h2 id="modal-title">Update status</h2>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>
        <p className="modal-issue">{issue.title}</p>

        <form onSubmit={handleSubmit} className="modal-form">
          {error && (
            <div className="modal-error" role="alert">
              <CircleAlert size={18} />
              <span>{error}</span>
            </div>
          )}

          <label htmlFor="status">New status</label>
          <select id="status" value={status} onChange={(e) => setStatus(e.target.value)}>
            {Object.entries(STATUS_LABELS).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>

          <label htmlFor="note">Note for the citizen (optional)</label>
          <textarea
            id="note"
            rows={4}
            maxLength={500}
            placeholder="e.g. Repair crew assigned, work planned for Friday."
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />

          <div className="modal-actions">
            <button type="button" className="btn btn-outline" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Saving...' : 'Save update'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default StatusModal;
