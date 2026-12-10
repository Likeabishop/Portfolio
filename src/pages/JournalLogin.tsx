import { useState, type FormEvent } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import JournalEmptyState from '../components/JournalEmptyState';
import JournalMeta from '../components/JournalMeta';
import { useAuth } from '../hooks/useAuth';
import { ApiError, isApiConfigured } from '../services/apiClient';
import { login } from '../services/journalApi';
import { journalPaths } from '../utils/paths';

const safeDestination = (from: unknown): string =>
  typeof from === 'string' && from.startsWith('/journal/manage') && from !== journalPaths.login
    ? from
    : journalPaths.manage;

const failureMessage = (error: unknown): string => {
  if (error instanceof ApiError && error.status === 429) {
    const wait = error.retryAfterSeconds ? ' Try again in about ' + Math.ceil(error.retryAfterSeconds / 60) + ' min.' : '';
    return 'Too many attempts.' + wait;
  }
  return error instanceof ApiError ? error.message : 'Could not sign in.';
};

const JournalLogin = () => {
  const { signedIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const destination = safeDestination((location.state as { from?: unknown } | null)?.from);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isApiConfigured) return <JournalEmptyState heading="h1" title="Backend not configured"
    description="Set VITE_FRAGMENTS_API_URL to the Fragments API address and rebuild to use the workspace." />;
  if (signedIn) return <Navigate to={destination} replace />;

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await login(username, password);
      navigate(destination, { replace: true });
    } catch (cause) {
      setError(failureMessage(cause));
      setPassword('');
      setSubmitting(false);
    }
  };

  return <>
    <JournalMeta title="Sign in" noindex />
    <h1 className="fr-serif pb-8 pt-4 text-4xl tracking-tight">Sign in</h1>
    <form onSubmit={onSubmit} className="grid max-w-sm gap-6 text-sm">
      <div>
        <label htmlFor="login-username" className="mb-2 block text-(color:--fr-muted)">Username</label>
        <input id="login-username" className="fr-field" type="text" autoComplete="username"
          required value={username} onChange={(event) => setUsername(event.target.value)} />
      </div>
      <div>
        <label htmlFor="login-password" className="mb-2 block text-(color:--fr-muted)">Password</label>
        <input id="login-password" className="fr-field" type="password" autoComplete="current-password"
          required value={password} onChange={(event) => setPassword(event.target.value)} />
      </div>
      {error && <p role="alert" className="text-(color:--fr-ink)">{error}</p>}
      <button type="submit" disabled={submitting}
        className="w-fit rounded-md bg-(--fr-ink) px-6 py-3 font-medium text-(color:--fr-paper) hover:opacity-90 disabled:opacity-60">
        {submitting ? 'Signing in…' : 'Sign in'}
      </button>
    </form>
  </>;
};

export default JournalLogin;
