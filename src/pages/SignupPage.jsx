import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { Eye, EyeOff, CircleAlert, CircleCheck } from 'lucide-react';
import AuthCard from '../components/AuthCard';
import { useAuth } from '../context/AuthContext';

function SignupPage() {
  const { user, signUp, configured } = useAuth();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (user) return <Navigate to="/dashboard" replace />;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');
    setSubmitting(true);

    const { data, error: signUpError } = await signUp(
      fullName.trim(),
      email.trim(),
      password
    );
    setSubmitting(false);

    if (signUpError) {
      setError(signUpError.message);
      return;
    }

    // With email confirmation switched on, Supabase creates the account but
    // returns no session until the person clicks the link in their inbox.
    if (!data.session) {
      setMessage('Account created. Check your email and click the confirmation link, then log in.');
    }
    // Otherwise the auth listener signs them in and we redirect above.
  };

  return (
    <AuthCard
      title="Create your account"
      subtitle="Join CivicTrack and help improve your city."
      footerText="Already have an account?"
      footerLabel="Log in"
      footerTo="/login"
    >
      <form className="auth-form" onSubmit={handleSubmit}>
        {error && (
          <div className="auth-alert auth-alert-error" role="alert">
            <CircleAlert size={18} />
            <span>{error}</span>
          </div>
        )}
        {message && (
          <div className="auth-alert auth-alert-success" role="status">
            <CircleCheck size={18} />
            <span>{message}</span>
          </div>
        )}

        <div className="auth-field">
          <label htmlFor="fullName">Full name</label>
          <input
            id="fullName"
            type="text"
            className="auth-input"
            autoComplete="name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
        </div>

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

        <div className="auth-field">
          <label htmlFor="password">Password</label>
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

        <button
          type="submit"
          className="btn btn-accent btn-lg auth-submit"
          disabled={submitting || !configured}
        >
          {submitting ? 'Creating account...' : 'Create account'}
        </button>
      </form>
    </AuthCard>
  );
}

export default SignupPage;
