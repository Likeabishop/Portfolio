import { useCallback, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { LoadError, LoadingNote } from '../components/AsyncStatus';
import JournalEmptyState from '../components/JournalEmptyState';
import JournalEntryCard from '../components/JournalEntryCard';
import JournalMeta from '../components/JournalMeta';
import { useAsyncData } from '../hooks/useAsyncData';
import { listPublicEntries, listPublicTags } from '../services/journalApi';

const INTRO =
  'An evolving collection of thoughts, observations, experiences and ideas. A place to document the process of understanding the world and oneself.';

const JournalHome = () => {
  const [query, setQuery] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedTag = searchParams.get('tag') || undefined;

  const toggleTag = (tag: string) => {
    setSearchParams((current) => {
      const next = new URLSearchParams(current);

      if (next.get('tag') === tag) {
        next.delete('tag');
      } else {
        next.set('tag', tag);
      }

      return next;
    });
  };

  const loadEntries = useCallback(
    () => listPublicEntries({ q: query, tag: selectedTag }),
    [query, selectedTag],
  );

  const loadTags = useCallback(() => listPublicTags(), []);

  const {
    loading,
    data: entries,
    error,
    reload,
  } = useAsyncData(loadEntries);

  const {
    loading: tagsLoading,
    data: tags,
    error: tagsError,
    reload: reloadTags,
  } = useAsyncData(loadTags);

  const hasFilters = query.trim().length > 0 || selectedTag !== undefined;

  const clearFilters = () => {
    setQuery('');
    setSearchParams({});
  };

  return (
    <>
      <JournalMeta
        title="Fragments"
        description={INTRO}
        type="website"
      />

      <section className="pb-14 pt-12 sm:pt-20">
        <h1 className="fr-serif text-5xl leading-none tracking-tight sm:text-7xl">
          Fragments
        </h1>

        <p className="fr-serif mt-8 max-w-[34rem] text-xl leading-relaxed text-(color:--fr-muted) sm:text-2xl sm:leading-relaxed">
          {INTRO}
        </p>
      </section>

      <section
        aria-label="Search and filter journal entries"
        className="mb-10 space-y-6 border-b border-(--fr-rule) pb-8"
      >
        <label className="block">
          <span className="mb-2 block text-sm text-(color:--fr-muted)">
            Search entries
          </span>

          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search thoughts, observations and ideas..."
            className="fr-field"
          />
        </label>

        <div>
          <h2 className="mb-3 text-sm text-(color:--fr-muted)">
            Explore by topic
          </h2>

          {tagsLoading && <LoadingNote />}

          {tagsError !== undefined && (
            <LoadError error={tagsError} onRetry={reloadTags} />
          )}

          {tags && tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  aria-pressed={selectedTag === tag}
                  onClick={() => toggleTag(tag)}
                  className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${selectedTag === tag
                    ? 'border-(--fr-ink) bg-(--fr-ink) text-(color:--fr-paper)'
                    : 'border-(--fr-rule) text-(color:--fr-muted) hover:border-(--fr-ink) hover:text-(color:--fr-ink)'
                    }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          )}
        </div>

        {hasFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="fr-link text-sm text-(color:--fr-accent)"
          >
            Clear filters
          </button>
        )}
      </section>

      {loading && <LoadingNote />}

      {error !== undefined && (
        <LoadError error={error} onRetry={reload} />
      )}

      {entries && (
        entries.length === 0 ? (
          <JournalEmptyState
            title={hasFilters ? 'No matching entries' : 'Nothing published yet'}
            description={
              hasFilters
                ? 'Try another search term or remove your filters.'
                : 'Entries appear here once they are published. Check back soon.'
            }
          />
        ) : (
          <div>
            {entries.map((entry) => (
              <JournalEntryCard key={entry.id} entry={entry} />
            ))}
          </div>
        )
      )}
    </>
  );
};

export default JournalHome;