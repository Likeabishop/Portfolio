import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { isApiConfigured } from '../services/apiClient';
import { journalPaths } from '../utils/paths';
import JournalEmptyState from './JournalEmptyState';

const RequireAuth = () => {
  const { signedIn } = useAuth();
  const location = useLocation();

  if (!isApiConfigured) {
    return <JournalEmptyState heading="h1" title="Backend not configured"
      description="Set VITE_FRAGMENTS_API_URL to the Fragments API address and rebuild to use the workspace." />;
  }
  if (!signedIn) return <Navigate to={journalPaths.login} replace state={{ from: location.pathname }} />;
  return <Outlet />;
};

export default RequireAuth;
