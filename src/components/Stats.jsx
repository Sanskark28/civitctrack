import { useEffect, useState } from 'react';
import { FileText, CheckCircle2, Users, TrendingUp } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import './Stats.css';

const formatNumber = (n) => Number(n).toLocaleString('en-IN');

function Stats() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    if (!supabase) return undefined;
    let cancelled = false;

    supabase.rpc('get_public_stats').then(({ data, error }) => {
      if (!cancelled && !error && data) setStats(data);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const rate =
    stats && stats.total > 0
      ? `${((stats.resolved / stats.total) * 100).toFixed(1)}%`
      : '—';

  const items = [
    { icon: FileText, value: stats ? formatNumber(stats.total) : '—', label: 'Issues Reported' },
    { icon: CheckCircle2, value: stats ? formatNumber(stats.resolved) : '—', label: 'Issues Resolved' },
    { icon: Users, value: stats ? formatNumber(stats.citizens) : '—', label: 'Active Citizens' },
    { icon: TrendingUp, value: rate, label: 'Resolution Rate' },
  ];

  return (
    <section id="stats" className="stats">
      <div className="container">
        <ul className="stats-grid">
          {items.map(({ icon: Icon, value, label }) => (
            <li key={label} className="stat-card">
              <span className="stat-icon">
                <Icon size={22} />
              </span>
              <strong className="stat-value">{value}</strong>
              <span className="stat-label">{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Stats;