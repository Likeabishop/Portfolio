import { Suspense } from 'react';
import { Helmet } from 'react-helmet-async';
import { Outlet, useMatch } from 'react-router-dom';
import JournalNavigation from '../components/JournalNavigation';
import '../journal.css';

const FONT_HREF =
  'https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&display=swap';

/**
 * Shell for every /journal route. Deliberately does not use the portfolio's
 * MainLayout: Fragments is a quieter, separate reading and writing space.
 */
const JournalLayout = () => {
  const isManage = useMatch('/journal/manage/*') !== null;

  return (
    <div className="fragments flex min-h-screen flex-col font-sans antialiased">
      <Helmet>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={FONT_HREF} />
      </Helmet>

      <a
        href="#fragments-main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded focus:bg-(--fr-wash) focus:px-3 focus:py-2"
      >
        Skip to content
      </a>

      <JournalNavigation area={isManage ? 'manage' : 'public'} />

      <main id="fragments-main" className="mx-auto w-full max-w-3xl flex-1 px-5 pb-24 sm:px-8">
        <Suspense fallback={<p className="py-16 text-(color:--fr-muted)">Opening…</p>}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
};

export default JournalLayout;
