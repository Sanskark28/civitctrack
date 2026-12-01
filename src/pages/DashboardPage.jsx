import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Mail, BadgeCheck, MapPin } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import { useAuth } from '../context/AuthContext';
import { categoryLabel, STATUS_LABELS } from '../lib/issueCategories';
import './DashboardPage.css';

function DashboardPage() {
  const { user, profile } = useAuth();
  const name = profile?.full_name || user.user_metadata?.full_name || 'there';

  const [issues, setIssues] = useState([]);
  const [loadingIssues, setLoadingIssues] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let cancelled = false;

    supabase
      .from('issues')
      .select('id, title, category, status, address, created_at')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(20)
      .then(({ data, error }) => {
        if (cancelled) return;
        if (error) setLoadError(error.message);
        else setIssues(data);
        setLoadingIssues(false);
      });

    return () => {
      cancelled = true;
    };
  }, [user.id]);

  return (
    <section className="dash">
      <div className="container">
        <div className="dash-header">
          <div>
            <h1>Hello, {name}</h1>
            <p>Welcome to your CivicTrack dashboard.</p>
          </div>
          <Link to="/report" className="btn btn-accent">
            <Plus size={18} />
            Report an Issue
          </Link>
        </div>

        <div className="dash-grid">
          <div className="dash-card">
            <h2>Your account</h2>
            <ul>
              <li><Mail size={18} /> {user.email}</li>
              <li><BadgeCheck size={18} /> Role: {profile?.role || 'citizen'}</li>
            </ul>
          </div>

          <div className="dash-card">
            <h2>Your reports</h2>

            {loadingIssues && <p className="dash-muted">Loading your reports...</p>}
            {loadError && <p className="dash-error">Could not load reports: {loadError}</p>}

            {!loadingIssues && !loadError && issues.length === 0 && (
              <p className="dash-muted">
                You have not reported anything yet. Use “Report an Issue” to get started.
              </p>
            )}

            {issues.length > 0 && (
              <ul className="dash-issues">
                {issues.map((issue) => (
                  <li key={issue.id} className="dash-issue">
                    <div className="dash-issue-main">
                      <Link to={`/issues/${issue.id}`}>
                        <strong>{issue.title}</strong>
                      </Link>
                      <span className="dash-issue-meta">
                        {categoryLabel(issue.category)} ·{' '}
                        {new Date(issue.created_at).toLocaleDateString()}
                      </span>
                      <span className="dash-issue-place">
                        <MapPin size={14} /> {issue.address}
                      </span>
                    </div>
                    <span className={`status-badge status-${issue.status}`}>
                      {STATUS_LABELS[issue.status] ?? issue.status}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default DashboardPage;
