import { useCallback, useState } from 'react';
import { LoadError, LoadingNote } from '../components/AsyncStatus';
import JournalEntryRow from '../components/JournalEntryRow';
import { useAsyncData } from '../hooks/useAsyncData';
import { listEntries } from '../services/journalApi';
import { ENTRY_TYPES, type EntryStatus, type EntryType, type JournalEntrySummary } from '../utils/types/journal.types';
import { ENTRY_TYPE_LABELS, formatMonth } from '../utils/format';

type StatusFilter = 'ALL' | EntryStatus;
type TypeFilter = 'ALL' | EntryType;
const STATUS_OPTIONS: { value: StatusFilter; label: string }[] = [
  { value: 'ALL', label: 'All' }, { value: 'DRAFT', label: 'Drafts' }, { value: 'PUBLISHED', label: 'Published' },
];
const isTypeFilter = (value: string): value is TypeFilter =>
  value === 'ALL' || (ENTRY_TYPES as readonly string[]).includes(value);

const groupByMonth = (entries: JournalEntrySummary[]): { month: string; entries: JournalEntrySummary[] }[] => {
  const groups: { month: string; entries: JournalEntrySummary[] }[] = [];
  for (const entry of entries) {
    const month = formatMonth(entry.updatedAt);
    const last = groups[groups.length - 1];
    if (last && last.month === month) last.entries.push(entry);
    else groups.push({ month, entries: [entry] });
  }
  return groups;
};

const JournalArchive = () => {
  const [status, setStatus] = useState<StatusFilter>('ALL');
  const [type, setType] = useState<TypeFilter>('ALL');
  const load = useCallback(() => listEntries({
    status: status === 'ALL' ? undefined : status,
    type: type === 'ALL' ? undefined : type,
  }), [status, type]);
  const { loading, data: visible, error, reload } = useAsyncData(load);

  return <>
    <h1 className="fr-serif pb-8 pt-4 text-4xl tracking-tight sm:text-5xl">Archive</h1>
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-(--fr-rule) pb-4">
      <div role="group" aria-label="Filter by status" className="flex gap-1 text-sm">
        {STATUS_OPTIONS.map((option) => <button key={option.value} type="button"
          aria-pressed={status === option.value} onClick={() => setStatus(option.value)}
          className={`rounded-full px-3 py-1.5 ${status === option.value
            ? 'bg-(--fr-ink) text-(color:--fr-paper)' : 'text-(color:--fr-muted) hover:text-(color:--fr-ink)'}`}>
          {option.label}
        </button>)}
      </div>
      <label className="flex items-center gap-2 text-sm text-(color:--fr-muted)">
        Type
        <select value={type} onChange={(event) => {
          const next = event.target.value;
          if (isTypeFilter(next)) setType(next);
        }} className="fr-field w-auto py-1.5">
          <option value="ALL">All types</option>
          {ENTRY_TYPES.map((entryType) => <option key={entryType} value={entryType}>
            {ENTRY_TYPE_LABELS[entryType]}
          </option>)}
        </select>
      </label>
    </div>
    {loading && <LoadingNote />}
    {error !== undefined && <LoadError error={error} onRetry={reload} />}
    {visible && (visible.length === 0
      ? <div className="py-16">
          <h2 className="fr-serif text-2xl">No entries match</h2>
          <button type="button" onClick={() => { setStatus('ALL'); setType('ALL'); }}
            className="fr-link mt-4 text-(color:--fr-accent)">Clear filters</button>
        </div>
      : groupByMonth(visible).map((group) => <section key={group.month} aria-label={group.month} className="pt-8">
          <h2 className="fr-serif text-xl text-(color:--fr-muted)">{group.month}</h2>
          <ul className="mt-2">{group.entries.map((entry) =>
            <JournalEntryRow key={entry.id} entry={entry} />)}</ul>
        </section>))}
  </>;
};

export default JournalArchive;
