import DemoNotice from '../components/DemoNotice';
import JournalEmptyState from '../components/JournalEmptyState';
import JournalEntryCard from '../components/JournalEntryCard';
import JournalMeta from '../components/JournalMeta';
import { IS_DEMO_CONTENT, getPublicEntries } from '../data/mockEntries';

const INTRO =
  'An evolving collection of thoughts, observations, experiences and ideas. A place to document the process of understanding the world and oneself.';

const JournalHome = () => {
  const entries = getPublicEntries();

  return (
    <>
      <JournalMeta title="Fragments" description={INTRO} noindex={IS_DEMO_CONTENT} />

      <section className="pb-14 pt-12 sm:pt-20">
        <h1 className="fr-serif text-5xl leading-none tracking-tight sm:text-7xl">Fragments</h1>
        <p className="fr-serif mt-8 max-w-[34rem] text-xl leading-relaxed text-(color:--fr-muted) sm:text-2xl sm:leading-relaxed">
          {INTRO}
        </p>
      </section>

      <DemoNotice />

      {entries.length === 0 ? (
        <JournalEmptyState
          title="Nothing published yet"
          description="Entries appear here once they are published. Check back soon."
        />
      ) : (
        <div>
          {entries.map((entry) => (
            <JournalEntryCard key={entry.id} entry={entry} />
          ))}
        </div>
      )}
    </>
  );
};

export default JournalHome;
