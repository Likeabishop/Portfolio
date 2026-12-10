import { useParams } from 'react-router-dom';
import ArticleLayout from '../components/ArticleLayout';
import DemoNotice from '../components/DemoNotice';
import JournalEmptyState from '../components/JournalEmptyState';
import JournalMeta from '../components/JournalMeta';
import { IS_DEMO_CONTENT, getReadableEntryBySlug } from '../data/mockEntries';
import { entryTitle } from '../utils/format';
import { journalPaths } from '../utils/paths';

const JournalEntryPage = () => {
  const { slug = '' } = useParams<{ slug: string }>();
  const entry = getReadableEntryBySlug(slug);

  if (!entry) {
    return (
      <>
        <JournalMeta title="Entry not found" noindex />
        <JournalEmptyState
          heading="h1"
          title="This entry isn’t here"
          description="It may have been unpublished, or the link may be mistyped."
          action={{ to: journalPaths.home, label: 'Back to Fragments' }}
        />
      </>
    );
  }

  return (
    <>
      <JournalMeta
        title={`${entryTitle(entry)} | Fragments`}
        description={entry.excerpt}
        noindex={IS_DEMO_CONTENT || entry.visibility === 'UNLISTED'}
      />
      <div className="pt-6">
        <DemoNotice />
      </div>
      <ArticleLayout entry={entry} />
    </>
  );
};

export default JournalEntryPage;
