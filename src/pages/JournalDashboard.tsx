import { useCallback } from 'react';
import { Link } from 'react-router-dom';
import { LoadError, LoadingNote } from '../components/AsyncStatus';
import JournalEmptyState from '../components/JournalEmptyState';
import JournalEntryRow from '../components/JournalEntryRow';
import { useAsyncData } from '../hooks/useAsyncData';
import { listEntries } from '../services/journalApi';
import { journalPaths } from '../utils/paths';

const RECENT_COUNT = 4;

const JournalDashboard = () => {
  const load = useCallback(() => listEntries(), []);
  const { loading, data: entries, error, reload } = useAsyncData(load);
  const published = entries?.filter((entry) => entry.status === 'PUBLISHED').length ?? 0;
  const drafts = (entries?.length ?? 0) - published;

  return <>
    <section className="pb-12 pt-4">
      <h1 className="fr-serif text-4xl tracking-tight sm:text-5xl">Welcome back.</h1>
      {entries && <p className="mt-4 text-(color:--fr-muted)">
        {published} published, {drafts} {drafts === 1 ? 'draft' : 'drafts'}.
      </p>}
      <Link to={journalPaths.newEntry}
        className="mt-8 inline-block rounded-md bg-(--fr-ink) px-6 py-3 font-medium text-(color:--fr-paper) hover:opacity-90">
        New entry
      </Link>
    </section>
    <section aria-labelledby="recent-heading">
      <div className="flex items-baseline justify-between border-b border-(--fr-rule) pb-3">
        <h2 id="recent-heading" className="fr-serif text-2xl">Recent</h2>
        <Link to={journalPaths.archive} className="fr-link text-sm text-(color:--fr-accent)">All entries</Link>
      </div>
      {loading && <LoadingNote />}
      {error !== undefined && <LoadError error={error} onRetry={reload} />}
      {entries && (entries.length === 0
        ? <JournalEmptyState title="A blank page"
            description="Your entries will appear here. Start with a single sentence."
            action={{ to: journalPaths.newEntry, label: 'Write the first entry' }} />
        : <ul>{entries.slice(0, RECENT_COUNT).map((entry) =>
            <JournalEntryRow key={entry.id} entry={entry} />)}</ul>)}
    </section>
  </>;
};

export default JournalDashboard;
