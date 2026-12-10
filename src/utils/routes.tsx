import { Suspense, lazy } from 'react';
import { Route } from 'react-router-dom';

const JournalLayout = lazy(() => import('../Layout/JournalLayout'));
const ManageLayout = lazy(() => import('../Layout/ManageLayout'));
const RequireAuth = lazy(() => import('../components/RequireAuth'));
const JournalHome = lazy(() => import('../pages/JournalHome'));
const JournalEntryPage = lazy(() => import('../pages/JournalEntryPage'));
const JournalDashboard = lazy(() => import('../pages/JournalDashboard'));
const JournalEditor = lazy(() => import('../pages/JournalEditor'));
const JournalArchive = lazy(() => import('../pages/JournalArchive'));
const JournalLogin = lazy(() => import('../pages/JournalLogin'));
const JournalNotFound = lazy(() => import('../pages/JournalNotFound'));

export const journalRoutes = (
  <Route path="/journal" element={<Suspense fallback={null}><JournalLayout /></Suspense>}>
    <Route index element={<JournalHome />} />
    <Route path=":slug" element={<JournalEntryPage />} />
    <Route path="manage" element={<ManageLayout />}>
      <Route path="login" element={<JournalLogin />} />
      <Route element={<RequireAuth />}>
        <Route index element={<JournalDashboard />} />
        <Route path="new" element={<JournalEditor />} />
        <Route path="archive" element={<JournalArchive />} />
        <Route path=":id" element={<JournalEditor />} />
      </Route>
    </Route>
    <Route path="*" element={<JournalNotFound />} />
  </Route>
);
