import { Link } from 'react-router-dom';
import { TriangleAlert } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './AuthCard.css';

function AuthCard({ title, subtitle, children, footerText, footerLabel, footerTo }) {
  const { configured } = useAuth();

  return (
    <section className="auth">
      <div className="auth-card">
        <h1>{title}</h1>
        <p className="auth-subtitle">{subtitle}</p>

        {!configured && (
          <div className="auth-alert auth-alert-warn" role="alert">
            <TriangleAlert size={18} />
            <span>
              Supabase is not connected. Add your keys to <code>.env.local</code> and
              restart <code>npm run dev</code>.
            </span>
          </div>
        )}

        {children}

        <p className="auth-footer">
          {footerText} <Link to={footerTo}>{footerLabel}</Link>
        </p>
      </div>
    </section>
  );
}

export default AuthCard;
