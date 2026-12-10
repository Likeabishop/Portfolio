import { Suspense, lazy } from 'react';
import { Route } from 'react-router-dom';

/**
 * Fragments route table. Everything is lazy-loaded so the journal adds nothing
 * to the portfolio's initial bundle.
 *
 * Route matching: React Router ranks static segments above dynamic ones, so
 * `/journal/manage` never matches `/journal/:slug`, and `/journal/manage/new`
 * and `/journal/manage/archive` never match `/journal/manage/:id`. Slugs and ids
 * must therefore avoid RESERVED_SEGMENTS (see utils/paths.ts).
 */
const JournalLayout = lazy(() => import('../Layout/JournalLayout'));
const ManageLayout = lazy(() => import('../Layout/ManageLayout'));
const JournalHome = lazy(() => import('../pages/JournalHome'));
const JournalEntryPage = lazy(() => import('../pages/JournalEntryPage'));
const JournalDashboard = lazy(() => import('../pages/JournalDashboard'));
const JournalEditor = lazy(() => import('../pages/JournalEditor'));
const JournalArchive = lazy(() => import('../pages/JournalArchive'));
const JournalNotFound = lazy(() => import('../pages/JournalNotFound'));

export const journalRoutes = (
  <Route
    path="/journal"
    element={
      <Suspense fallback={null}>
        <JournalLayout />
      </Suspense>
    }
  >
    {/* Public */}
    <Route index element={<JournalHome />} />
    <Route path=":slug" element={<JournalEntryPage />} />

    {/* Private workspace: DEVELOPMENT SCAFFOLDING, no authentication (see ManageLayout). */}
    <Route path="manage" element={<ManageLayout />}>
      <Route index element={<JournalDashboard />} />
      <Route path="new" element={<JournalEditor />} />
      <Route path="archive" element={<JournalArchive />} />
      <Route path=":id" element={<JournalEditor />} />
    </Route>

    <Route path="*" element={<JournalNotFound />} />
  </Route>
);
