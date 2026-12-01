import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Pencil, TriangleAlert, CircleCheck } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import { categoryLabel, formatDate, STATUS_LABELS } from '../lib/issueCategories';
import StatusBadge from '../components/StatusBadge';
import StatusModal from '../components/StatusModal';
import './AdminPage.css';

const FETCH_LIMIT = 200;
const TABS = ['all', ...Object.keys(STATUS_LABELS)];

function AdminPage() {
  const [issues, setIssues] = useState([]);
  const [reporters, setReporters] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [tab, setTab] = useState('all');
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState(null);
  const [toast, setToast] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const { data, error: fetchError } = await supabase
        .from('issues')
        .select('id, title, category, status, address, created_at, user_id')
        .order('created_at', { ascending: false })
        .limit(FETCH_LIMIT);

      if (cancelled) return;
      if (fetchError) {
        setError(fetchError.message);
        setLoading(false);
        return;
      }
      setIssues(data);

      const ids = [...new Set(data.map((i) => i.user_id))];
      if (ids.length > 0) {
        const { data: profiles } = await supabase
          .from('profiles')
          .select('id, full_name')
          .in('id', ids);
        if (!cancelled && profiles) {
          setReporters(Object.fromEntries(profiles.map((p) => [p.id, p.full_name])));
        }
      }
      if (!cancelled) setLoading(false);
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const counts = useMemo(() => {
    const result = { all: issues.length };
    Object.keys(STATUS_LABELS).forEach((s) => {
      result[s] = issues.filter((i) => i.status === s).length;
    });
    return result;
  }, [issues]);

  const visible = useMemo(() => {
    const term = search.trim().toLowerCase();
    return issues.filter((issue) => {
      if (tab !== 'all' && issue.status !== tab) return false;
      if (!term) return true;
      const reporter = (reporters[issue.user_id] || '').toLowerCase();
      return (
        issue.title.toLowerCase().includes(term) ||
        issue.address.toLowerCase().includes(term) ||
        reporter.includes(term)
      );
    });
  }, [issues, tab, search, reporters]);

  const handleSaved = (issueId, newStatus) => {
    setIssues((list) => list.map((i) => (i.id === issueId ? { ...i, status: newStatus } : i)));
    setEditing(null);
    setToast(`Status updated to “${STATUS_LABELS[newStatus]}”.`);
    setTimeout(() => setToast(''), 3500);
  };

  return (
    <section className="admin">
      <div className="container">
        <div className="admin-header">
          <h1>Admin panel</h1>
          <p>Review citizen reports and keep everyone updated on progress.</p>
        </div>

        <div className="admin-stats">
          <div className="admin-stat">
            <strong>{counts.all}</strong>
            <span>Total reports</span>
          </div>
          <div className="admin-stat">
            <strong>{counts.submitted}</strong>
            <span>Awaiting review</span>
          </div>
          <div className="admin-stat">
            <strong>{counts.under_review + counts.in_progress}</strong>
            <span>In the pipeline</span>
          </div>
          <div className="admin-stat">
            <strong>{counts.resolved}</strong>
            <span>Resolved</span>
          </div>
        </div>

        <div className="admin-toolbar">
          <div className="admin-tabs" role="tablist" aria-label="Filter by status">
            {TABS.map((key) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={tab === key}
                className={`admin-tab ${tab === key ? 'admin-tab-active' : ''}`}
                onClick={() => setTab(key)}
              >
                {key === 'all' ? 'All' : STATUS_LABELS[key]}
                <span>{counts[key]}</span>
              </button>
            ))}
          </div>

          <div className="admin-search">
            <Search size={18} />
            <input
              type="search"
              placeholder="Search title, place or reporter"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search reports"
            />
          </div>
        </div>

        {error && (
          <div className="admin-message admin-error" role="alert">
            <TriangleAlert size={20} />
            <p>Could not load reports: {error}</p>
          </div>
        )}

        {loading && !error && <p className="admin-muted" role="status">Loading reports...</p>}

        {!loading && !error && visible.length === 0 && (
          <p className="admin-muted">No reports match this view.</p>
        )}

        {visible.length > 0 && (
          <ul className="admin-list">
            {visible.map((issue) => (
              <li key={issue.id} className="admin-row">
                <div className="admin-row-main">
                  <Link to={`/issues/${issue.id}`}>{issue.title}</Link>
                  <span>{categoryLabel(issue.category)} · {issue.address}</span>
                </div>
                <div className="admin-row-meta">
                  <span>{reporters[issue.user_id] || 'Unknown'}</span>
                  <span>{formatDate(issue.created_at)}</span>
                </div>
                <StatusBadge status={issue.status} />
                <button
                  type="button"
                  className="btn btn-outline admin-edit"
                  onClick={() => setEditing(issue)}
                >
                  <Pencil size={15} />
                  Update
                </button>
              </li>
            ))}
          </ul>
        )}

        {issues.length >= FETCH_LIMIT && (
          <p className="admin-muted">Showing the {FETCH_LIMIT} most recent reports.</p>
        )}
      </div>

      {editing && (
        <StatusModal
          issue={editing}
          onClose={() => setEditing(null)}
          onSaved={handleSaved}
        />
      )}

      {toast && (
        <div className="admin-toast" role="status">
          <CircleCheck size={18} />
          {toast}
        </div>
      )}
    </section>
  );
}

export default AdminPage;
