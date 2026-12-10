import { Link } from 'react-router-dom';
import { ENTRY_TYPE_LABELS, VISIBILITY_LABELS, entryTitle, formatDate } from '../utils/format';
import { journalPaths } from '../utils/paths';
import StatusBadge from './StatusBadge';
import type { JournalEntry } from '../utils/types/journal.types';

/** Compact workspace row used by the dashboard and the archive. */
const JournalEntryRow = ({ entry }: { entry: JournalEntry }) => (
  <li className="relative flex items-start justify-between gap-4 border-t border-(--fr-rule) py-4 first:border-t-0">
    <div className="min-w-0">
      <Link to={journalPaths.editEntry(entry.id)} className="fr-link fr-serif block truncate text-lg after:absolute after:inset-0">
        {entryTitle(entry)}
      </Link>
      <p className="mt-1 text-sm text-(color:--fr-muted)">
        {ENTRY_TYPE_LABELS[entry.entryType]}, {VISIBILITY_LABELS[entry.visibility].label.toLowerCase()}. Edited{' '}
        <time dateTime={entry.updatedAt}>{formatDate(entry.updatedAt)}</time>
      </p>
    </div>
    <StatusBadge status={entry.status} />
  </li>
);

export default JournalEntryRow;
