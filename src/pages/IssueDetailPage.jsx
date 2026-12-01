import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, MapPin, Calendar, Tag, ExternalLink, Link2, Check } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import { categoryLabel, formatDate, formatDateTime } from '../lib/issueCategories';
import StatusBadge from '../components/StatusBadge';
import StatusTimeline from '../components/StatusTimeline';
import './IssueDetailPage.css';

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function IssueDetailPage() {
  const { id } = useParams();
  const [issue, setIssue] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');
    setIssue(null);

    if (!supabase || !UUID_PATTERN.test(id)) {
      setLoading(false);
      return undefined;
    }

    supabase
      .from('issues')
      .select('*')
      .eq('id', id)
      .maybeSingle()
      .then(({ data, error: fetchError }) => {
        if (cancelled) return;
        if (fetchError) setError(fetchError.message);
        else setIssue(data);
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  // Status history written by the admin panel.
  useEffect(() => {
    if (!supabase || !UUID_PATTERN.test(id)) return undefined;
    let cancelled = false;

    supabase
      .from('issue_status_history')
      .select('id, status, note, created_at')
      .eq('issue_id', id)
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        if (!cancelled) setHistory(data ?? []);
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  if (loading) {
    return <p className="detail-state" role="status">Loading issue...</p>;
  }

  if (error || !issue) {
    return (
      <section className="detail-state detail-missing">
        <h1>{error ? 'Could not load this issue' : 'Issue not found'}</h1>
        <p>{error || 'It may have been removed, or the link is incorrect.'}</p>
        <Link to="/explore" className="btn btn-primary">
          <ArrowLeft size={18} />
          Back to Explore
        </Link>
      </section>
    );
  }

  const hasCoords = issue.latitude != null && issue.longitude != null;
  const mapUrl = hasCoords
    ? `https://www.openstreetmap.org/?mlat=${issue.latitude}&mlon=${issue.longitude}#map=17/${issue.latitude}/${issue.longitude}`
    : null;

  return (
    <section className="detail">
      <div className="container">
        <Link to="/explore" className="detail-back">
          <ArrowLeft size={18} />
          Back to Explore
        </Link>

        <div className="detail-layout">
          <article className="detail-main">
            <div className="detail-title-row">
              <h1>{issue.title}</h1>
              <StatusBadge status={issue.status} />
            </div>

            {issue.photo_url && (
              <a href={issue.photo_url} target="_blank" rel="noreferrer" className="detail-photo">
                <img src={issue.photo_url} alt={`Photo of: ${issue.title}`} />
              </a>
            )}

            <h2>Description</h2>
            <p className="detail-description">{issue.description}</p>
          </article>

          <aside className="detail-side">
            <div className="detail-card">
              <h2>Progress</h2>
              <StatusTimeline status={issue.status} />
            </div>

            {history.length > 0 && (
              <div className="detail-card">
                <h2>Activity</h2>
                <ul className="detail-activity">
                  {history.map((entry) => (
                    <li key={entry.id}>
                      <div className="detail-activity-head">
                        <StatusBadge status={entry.status} />
                        <time dateTime={entry.created_at}>{formatDateTime(entry.created_at)}</time>
                      </div>
                      {entry.note && <p>{entry.note}</p>}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="detail-card">
              <h2>Details</h2>
              <ul className="detail-facts">
                <li>
                  <Tag size={18} />
                  <span>{categoryLabel(issue.category)}</span>
                </li>
                <li>
                  <MapPin size={18} />
                  <span>{issue.address}</span>
                </li>
                <li>
                  <Calendar size={18} />
                  <span>Reported {formatDate(issue.created_at)}</span>
                </li>
              </ul>

              <div className="detail-actions">
                {mapUrl && (
                  <a href={mapUrl} target="_blank" rel="noreferrer" className="btn btn-outline">
                    <ExternalLink size={16} />
                    View on map
                  </a>
                )}
                <button type="button" className="btn btn-outline" onClick={copyLink}>
                  {copied ? <Check size={16} /> : <Link2 size={16} />}
                  {copied ? 'Link copied' : 'Copy link'}
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default IssueDetailPage;
