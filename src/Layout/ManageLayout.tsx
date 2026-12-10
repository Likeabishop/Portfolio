import { Outlet } from 'react-router-dom';
import JournalMeta from '../components/JournalMeta';

/**
 * Wraps every /journal/manage route.
 *
 * DEVELOPMENT SCAFFOLDING ONLY. There is no authentication in M1. This is a
 * client-side route in a static site: anyone can open it, and hiding or
 * redirecting it in the browser would not make it secure. Real access control
 * must be enforced by the backend (M2+).
 */
const ManageLayout = () => (
  <>
    <JournalMeta title="Journal workspace" noindex />
    <aside
      role="note"
      className="mb-10 rounded-md border border-(--fr-rule) bg-(--fr-wash) px-4 py-3 text-sm leading-relaxed text-(color:--fr-muted)"
    >
      <strong className="font-medium text-(color:--fr-ink)">Development scaffolding.</strong> This workspace has no
      sign-in and is not secure. It shows mock data, and nothing here is saved.
    </aside>
    <Outlet />
  </>
);

export default ManageLayout;
