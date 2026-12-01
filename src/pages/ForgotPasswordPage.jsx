import { useState } from 'react';
import { CircleAlert, CircleCheck } from 'lucide-react';
import AuthCard from '../components/AuthCard';
import { useAuth } from '../context/AuthContext';

function ForgotPasswordPage() {
  const { sendPasswordReset, configured } = useAuth();

  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    const { error: resetError } = await sendPasswordReset(email.trim());
    setSubmitting(false);

    if (resetError) setError(resetError.message);
    else setSent(true);
  };

  return (
    <AuthCard
      title="Forgot your password?"
      subtitle="Enter your email and we will send you a link to choose a new one."
      footerText="Remembered it?"
      footerLabel="Back to login"
      footerTo="/login"
    >
      {sent ? (
        <div className="auth-form">
          <div className="auth-alert auth-alert-success" role="status">
            <CircleCheck size={18} />
            <span>
              If an account exists for <strong>{email.trim()}</strong>, a reset
              link is on its way. Check your inbox and your spam folder. The
              link expires after a while.
            </span>
          </div>
          <button
            type="button"
            className="btn btn-outline btn-lg auth-submit"
            onClick={() => setSent(false)}
          >
            Use a different email
          </button>
        </div>
      ) : (
        <form className="auth-form" onSubmit={handleSubmit}>
          {error && (
            <div className="auth-alert auth-alert-error" role="alert">
              <CircleAlert size={18} />
              <span>{error}</span>
            </div>
          )}

          <div className="auth-field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              className="auth-input"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-lg auth-submit"
            disabled={submitting || !configured}
          >
            {submitting ? 'Sending...' : 'Send reset link'}
          </button>
        </form>
      )}
    </AuthCard>
  );
}

export default ForgotPasswordPage;
