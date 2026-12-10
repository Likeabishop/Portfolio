import { Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import JournalMeta from '../components/JournalMeta';

const ManageLayout = () => {
  const { signedIn, signOut } = useAuth();
  return <>
    <JournalMeta title="Journal workspace" noindex />
    {signedIn && <div className="mb-10 flex items-center justify-between text-sm text-(color:--fr-muted)">
      <span>Signed in</span>
      <button type="button" onClick={signOut} className="fr-link py-1">Sign out</button>
    </div>}
    <Outlet />
  </>;
};

export default ManageLayout;
