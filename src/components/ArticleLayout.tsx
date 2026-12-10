import { Link } from 'react-router-dom';
import { ENTRY_TYPE_LABELS, entryTitle, formatDate, readingTimeMinutes, splitParagraphs } from '../utils/format';
import { journalPaths } from '../utils/paths';
import type { JournalEntry } from '../utils/types/journal.types';

const BackLink = () => (
  <Link to={journalPaths.home} className="fr-link text-sm text-(color:--fr-muted)">
    Back to Fragments
  </Link>
);

/** Reusable editorial layout for a single published entry. */
const ArticleLayout = ({ entry }: { entry: JournalEntry }) => {
  const featured = entry.media.find((m) => m.kind === 'IMAGE' && m.isFeatured);

  return (
    <article className="pt-6">
      <BackLink />

      <header className="mt-10">
        <h1 className="fr-serif text-4xl leading-tight tracking-tight sm:text-5xl">{entryTitle(entry)}</h1>
        <p className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-sm text-(color:--fr-muted)">
          <span className="italic">{ENTRY_TYPE_LABELS[entry.entryType]}</span>
          {entry.publishedAt && <time dateTime={entry.publishedAt}>{formatDate(entry.publishedAt)}</time>}
          <span>{readingTimeMinutes(entry.content)} min read</span>
        </p>
      </header>

      {featured && (
        <figure className="mt-10">
          <img src={featured.url} alt={featured.alt ?? ''} className="w-full rounded-sm" />
          {featured.caption && (
            <figcaption className="mt-2 text-sm text-(color:--fr-muted)">{featured.caption}</figcaption>
          )}
        </figure>
      )}

      <div className="fr-prose mt-10 max-w-[38rem]">
        {splitParagraphs(entry.content).map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>

      {entry.tags.length > 0 && (
        <p className="mt-10 text-sm text-(color:--fr-muted)">
          <span className="sr-only">Tags: </span>
          {entry.tags.join(', ')}
        </p>
      )}

      <footer className="mt-16 border-t border-(--fr-rule) pt-6">
        <BackLink />
      </footer>
    </article>
  );
};

export default ArticleLayout;
