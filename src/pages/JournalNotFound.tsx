import JournalEmptyState from '../components/JournalEmptyState';
import JournalMeta from '../components/JournalMeta';
import { journalPaths } from '../utils/paths';

const JournalNotFound = () => (
  <>
    <JournalMeta title="Page not found" noindex />
    <JournalEmptyState
      heading="h1"
      title="Nothing here"
      description="That page doesn’t exist in the journal."
      action={{ to: journalPaths.home, label: 'Back to Fragments' }}
    />
  </>
);

export default JournalNotFound;
