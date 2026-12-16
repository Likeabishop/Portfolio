import { useCallback } from 'react';
import { useParams } from 'react-router-dom';
import ArticleLayout from '../components/ArticleLayout';
import { LoadError, LoadingNote } from '../components/AsyncStatus';
import JournalEmptyState from '../components/JournalEmptyState';
import JournalMeta from '../components/JournalMeta';
import { useAsyncData } from '../hooks/useAsyncData';
import { getPublicEntry } from '../services/journalApi';
import { entryTitle } from '../utils/format';
import { journalPaths } from '../utils/paths';
import { ApiError } from '../services/apiClient';

const JournalEntryPage = () => {
  const { slug = '' } = useParams<{ slug: string }>();

  const load = useCallback(() => getPublicEntry(slug), [slug]);
  const { loading, data: entry, error, reload } = useAsyncData(load);

  if (loading) {
    return (
      <>
        <JournalMeta title="Loading entry" noindex />
        <LoadingNote label="Loading entry..." />
      </>
    );
  }

  if (error instanceof ApiError && error.status === 404) {
    return (
      <>
        <JournalMeta title="Entry not found" noindex />
        <JournalEmptyState
          heading="h1"
          title="This entry isn't here"
          description="It may have been unpublished, or the link may be mistyped."
          action={{ to: journalPaths.home, label: 'Back to Fragments' }}
        />
      </>
    );
  }

  if (error !== undefined) {
    return (
      <>
        <JournalMeta title="Unable to load entry" noindex />
        <LoadError error={error} onRetry={reload} />
      </>
    );
  }

  if (!entry) {
    return (
      <>
        <JournalMeta title="Entry not found" noindex />
        <JournalEmptyState
          heading="h1"
          title="This entry isn't here"
          description="It may have been unpublished, or the link may be mistyped."
          action={{ to: journalPaths.home, label: 'Back to Fragments' }}
        />
      </>
    );
  }

  return (
    <>
      <JournalMeta
        title={entryTitle(entry)}
        description={entry.excerpt}
        type="article"
        noindex={entry.visibility === 'UNLISTED'}
        publishedAt={entry.publishedAt}
        updatedAt={entry.updatedAt}
        image={entry.media.find(
          (media) => media.kind === 'IMAGE' && media.featured,
        )?.url}
      />
      <ArticleLayout entry={entry} />
    </>
  );
};

export default JournalEntryPage;