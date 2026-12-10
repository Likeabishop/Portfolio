import { Link, NavLink } from 'react-router-dom';
import { journalPaths } from '../utils/paths';

interface JournalNavigationProps {
  area: 'public' | 'manage';
}

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `fr-link py-2 ${isActive ? 'text-(color:--fr-ink)' : 'text-(color:--fr-muted)'}`;

const JournalNavigation = ({ area }: JournalNavigationProps) => (
  <header className="mx-auto flex w-full max-w-3xl items-baseline justify-between gap-6 px-5 pt-8 pb-4 sm:px-8">
    <Link to={journalPaths.home} className="fr-serif text-xl tracking-tight">
      Fragments
    </Link>

    <nav aria-label={area === 'manage' ? 'Journal workspace' : 'Journal'} className="flex flex-wrap items-baseline justify-end gap-x-5 text-sm">
      {area === 'manage' ? (
        <>
          <NavLink to={journalPaths.manage} end className={linkClass}>
            Dashboard
          </NavLink>
          <NavLink to={journalPaths.archive} className={linkClass}>
            Archive
          </NavLink>
          <NavLink to={journalPaths.newEntry} className={linkClass}>
            New entry
          </NavLink>
          <NavLink to={journalPaths.home} end className={linkClass}>
            View journal
          </NavLink>
        </>
      ) : (
        <>
          {/* Development shortcut only. The workspace is not linked from production builds. */}
          {import.meta.env.DEV && (
            <Link to={journalPaths.manage} className="fr-link py-2 text-(color:--fr-muted)">
              Write
            </Link>
          )}
          <Link to="/" className="fr-link py-2 text-(color:--fr-muted)">
            Portfolio
          </Link>
        </>
      )}
    </nav>
  </header>
);

export default JournalNavigation;
