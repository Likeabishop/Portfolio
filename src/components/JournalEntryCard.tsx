import { Link } from 'react-router-dom';
import { ENTRY_TYPE_LABELS, EXPRESSION_FORMAT_LABELS, entryTitle, formatDate } from '../utils/format';
import { journalPaths } from '../utils/paths';
import type { JournalEntrySummary } from '../utils/types/journal.types';

/** Public list item for a published entry. The whole card is the tap target. */
const JournalEntryCard = ({ entry }: { entry: JournalEntrySummary }) => {
  if (!entry.slug || !entry.publishedAt) return null;

  return (
    <article className="relative border-t border-(--fr-rule) py-8 first:border-t-0 first:pt-0">
      <h2 className="fr-serif text-2xl leading-snug sm:text-[1.75rem]">
        <Link to={journalPaths.entry(entry.slug)} className="fr-link after:absolute after:inset-0">
          {entryTitle(entry)}
        </Link>
      </h2>
      <p className="mt-2 max-w-prose leading-relaxed text-(color:--fr-muted)">{entry.excerpt}</p>
      <p className="mt-3 flex flex-wrap gap-x-4 text-sm text-(color:--fr-muted)">
        <span className="italic">{ENTRY_TYPE_LABELS[entry.entryType]}</span>
        <span>{EXPRESSION_FORMAT_LABELS[entry.expressionFormat ?? 'WRITTEN'].label}</span>
        <time dateTime={entry.publishedAt}>{formatDate(entry.publishedAt)}</time>
      </p>
      {entry.tags.length > 0 && (
  <ul
    aria-label="Entry topics"
    className="mt-4 flex flex-wrap gap-2"
  >
    {entry.tags.map((tag) => (
      <li
        key={tag}
        className="rounded-full border border-(--fr-rule) px-2.5 py-1 text-xs text-(color:--fr-muted)"
      >
        {tag}
      </li>
    ))}
  </ul>
)}
    </article>
  );
};

export default JournalEntryCard;
