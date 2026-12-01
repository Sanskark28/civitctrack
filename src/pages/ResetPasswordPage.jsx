import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff, CircleAlert, CircleCheck } from 'lucide-react';
import AuthCard from '../components/AuthCard';
import { useAuth } from '../context/AuthContext';
import '../components/ProtectedRoute.css';

function ResetPasswordPage() {
  const { user, loading, updatePassword } = useAuth();

  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (password !== confirm) {
      setError('The two passwords do not match.');
      return;
    }

    setSubmitting(true);
    const { error: updateError } = await updatePassword(password);
    setSubmitting(false);

    if (updateError) setError(updateError.message);
    else setDone(true);
  };

  // The emailed link signs the person in temporarily; wait for that to finish.
  if (loading) {
    return (
      <div className="route-loading" role="status">
        <span className="route-spinner" />
        Checking your reset link...
      </div>
    );
  }

  if (!user) {
    return (
      <AuthCard
        title="Link expired or invalid"
        subtitle="Reset links work once and expire after a while. Request a new one to continue."
        footerText="Remembered it?"
        footerLabel="Back to login"
        footerTo="/login"
      >
        <Link to="/forgot-password" className="btn btn-primary btn-lg auth-submit">
          Request a new link
        </Link>
      </AuthCard>
    );
  }

  if (done) {
    return (
      <AuthCard
        title="Password updated"
        subtitle="You can now use your new password to log in."
        footerText="Not you?"
        footerLabel="Go to the home page"
        footerTo="/"
      >
        <div className="auth-form">
          <div className="auth-alert auth-alert-success" role="status">
            <CircleCheck size={18} />
            <span>Your password was changed and you are signed in.</span>
          </div>
          <Link to="/dashboard" className="btn btn-accent btn-lg auth-submit">
            Continue to dashboard
          </Link>
        </div>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title="Choose a new password"
      subtitle="Pick something you have not used before."
      footerText="Changed your mind?"
      footerLabel="Back to login"
      footerTo="/login"
    >
      <form className="auth-form" onSubmit={handleSubmit}>
        {error && (
          <div className="auth-alert auth-alert-error" role="alert">
            <CircleAlert size={18} />
            <span>{error}</span>
          </div>
        )}

        <div className="auth-field">
          <label htmlFor="password">New password</label>
          <div className="auth-input-wrap">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              className="auth-input"
              autoComplete="new-password"
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              className="auth-toggle"
              onClick={() => setShowPassword((s) => !s)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          <span className="auth-hint">Use at least 8 characters.</span>
        </div>

        <div className="auth-field">
          <label htmlFor="confirm">Confirm new password</label>
          <input
            id="confirm"
            type={showPassword ? 'text' : 'password'}
            className="auth-input"
            autoComplete="new-password"
            minLength={8}
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary btn-lg auth-submit"
          disabled={submitting}
        >
          {submitting ? 'Saving...' : 'Update password'}
        </button>
      </form>
    </AuthCard>
  );
}

export default ResetPasswordPage;
