import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, X, SearchX, TriangleAlert } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import { CATEGORIES, STATUS_LABELS } from '../lib/issueCategories';
import IssueCard from '../components/IssueCard';
import './ExplorePage.css';

const PAGE_SIZE = 12;

const validCategory = (value) => (CATEGORIES.some((c) => c.slug === value) ? value : '');
const validStatus = (value) => (Object.hasOwn(STATUS_LABELS, value) ? value : '');

function ExplorePage() {
  const [params, setParams] = useSearchParams();
  const category = validCategory(params.get('category'));
  const status = validStatus(params.get('status'));
  const q = (params.get('q') || '').trim();

  const [searchText, setSearchText] = useState(params.get('q') || '');
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [issues, setIssues] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const setParam = (key, value) => {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (value) next.set(key, value);
        else next.delete(key);
        return next;
      },
      { replace: true }
    );
    setLimit(PAGE_SIZE);
  };

  // Wait until the person stops typing before searching.
  useEffect(() => {
    const timer = setTimeout(() => {
      const trimmed = searchText.trim();
      if (trimmed !== q) {
        setParams(
          (prev) => {
            const next = new URLSearchParams(prev);
            if (trimmed) next.set('q', trimmed);
            else next.delete('q');
            return next;
          },
          { replace: true }
        );
        setLimit(PAGE_SIZE);
      }
    }, 350);
    return () => clearTimeout(timer);
  }, [searchText, q, setParams]);

  // Load issues whenever a filter or the page size changes.
  useEffect(() => {
    if (!supabase) {
      setError('Supabase is not connected. Check your .env.local file.');
      setLoading(false);
      return undefined;
    }

    let cancelled = false;
    setLoading(true);
    setError('');

    let query = supabase
      .from('issues')
      .select('id, title, category, status, address, photo_url, created_at', { count: 'exact' })
      .order('created_at', { ascending: false })
      .range(0, limit - 1);

    if (category) query = query.eq('category', category);
    if (status) query = query.eq('status', status);
    if (q) {
      // Remove characters that have a special meaning in the filter syntax.
      const safe = q.replace(/[,()%*\\]/g, ' ').trim();
      if (safe) {
        query = query.or(
          `title.ilike.%${safe}%,description.ilike.%${safe}%,address.ilike.%${safe}%`
        );
      }
    }

    query.then(({ data, error: fetchError, count }) => {
      if (cancelled) return;
      if (fetchError) {
        setError(fetchError.message);
      } else {
        setIssues(data);
        setTotal(count ?? data.length);
      }
      setLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, [category, status, q, limit]);

  const hasFilters = Boolean(category || status || q || searchText);

  const clearFilters = () => {
    setSearchText('');
    setParams({}, { replace: true });
    setLimit(PAGE_SIZE);
  };

  return (
    <>
      <section className="explore-head">
        <div className="container">
          <h1>Explore issues</h1>
          <p>See what has been reported in your city and how each problem is progressing.</p>

          <div className="explore-filters">
            <div className="explore-search">
              <Search size={18} />
              <input
                type="search"
                placeholder="Search by title, description or place"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                aria-label="Search issues"
              />
            </div>

            <select
              className="explore-select"
              value={category}
              onChange={(e) => setParam('category', e.target.value)}
              aria-label="Filter by category"
            >
              <option value="">All categories</option>
              {CATEGORIES.map((c) => (
                <option key={c.slug} value={c.slug}>{c.label}</option>
              ))}
            </select>

            <select
              className="explore-select"
              value={status}
              onChange={(e) => setParam('status', e.target.value)}
              aria-label="Filter by status"
            >
              <option value="">All statuses</option>
              {Object.entries(STATUS_LABELS).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>

            {hasFilters && (
              <button type="button" className="btn btn-ghost" onClick={clearFilters}>
                <X size={16} />
                Clear
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="explore-results">
        <div className="container">
          {error && (
            <div className="explore-message explore-error" role="alert">
              <TriangleAlert size={22} />
              <p>Could not load issues: {error}</p>
            </div>
          )}

          {!error && loading && issues.length === 0 && (
            <p className="explore-status" role="status">Loading issues...</p>
          )}

          {!error && !loading && issues.length === 0 && (
            <div className="explore-message">
              <SearchX size={34} />
              <h2>{hasFilters ? 'No issues match your filters' : 'No issues reported yet'}</h2>
              <p>
                {hasFilters
                  ? 'Try a different search or clear the filters.'
                  : 'Be the first to report a problem in your neighbourhood.'}
              </p>
              {hasFilters ? (
                <button type="button" className="btn btn-outline" onClick={clearFilters}>
                  Clear filters
                </button>
              ) : (
                <Link to="/report" className="btn btn-accent">Report an Issue</Link>
              )}
            </div>
          )}

          {issues.length > 0 && (
            <>
              <p className="explore-status" role="status">
                Showing {issues.length} of {total} {total === 1 ? 'issue' : 'issues'}
              </p>
              <ul className="explore-grid">
                {issues.map((issue) => (
                  <li key={issue.id}>
                    <IssueCard issue={issue} />
                  </li>
                ))}
              </ul>

              {issues.length < total && (
                <div className="explore-more">
                  <button
                    type="button"
                    className="btn btn-outline btn-lg"
                    onClick={() => setLimit((l) => l + PAGE_SIZE)}
                    disabled={loading}
                  >
                    {loading ? 'Loading...' : 'Load more'}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}

export default ExplorePage;
