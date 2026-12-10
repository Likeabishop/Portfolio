import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import JournalEmptyState from '../components/JournalEmptyState';
import { getEntryById } from '../data/mockEntries';
import { ENTRY_TYPE_LABELS, VISIBILITY_LABELS, countWords } from '../utils/format';
import { journalPaths } from '../utils/paths';
import { ENTRY_TYPES, VISIBILITIES, type EntryType, type JournalEntry, type Visibility } from '../utils/types/journal.types';

const isEntryType = (value: string): value is EntryType => (ENTRY_TYPES as readonly string[]).includes(value);

/**
 * Writing surface. Everything here is local component state so the interface
 * can be exercised: nothing is saved, autosaved or published (M2 and M3).
 */
const EditorSurface = ({ entry }: { entry?: JournalEntry }) => {
  const [title, setTitle] = useState(entry?.title ?? '');
  const [content, setContent] = useState(entry?.content ?? '');
  const [entryType, setEntryType] = useState<EntryType>(entry?.entryType ?? 'REFLECTION');
  const [visibility, setVisibility] = useState<Visibility>(entry?.visibility ?? 'PRIVATE');
  const [tags, setTags] = useState(entry?.tags.join(', ') ?? '');

  const words = countWords(content);

  return (
    <div className="fr-editor">
      <h1 className="sr-only">{entry ? 'Edit entry' : 'New entry'}</h1>
      <div className="fr-chrome flex flex-wrap items-center justify-between gap-3 text-sm">
        <Link to={journalPaths.manage} className="fr-link py-2 text-(color:--fr-muted)">
          Back to dashboard
        </Link>
        <div className="flex items-center gap-3">
          <span className="text-(color:--fr-muted)">Not saved</span>
          <button
            type="button"
            disabled
            className="rounded-md border border-(--fr-rule) px-3 py-1.5 text-(color:--fr-muted) opacity-60"
          >
            Save draft
          </button>
          <button
            type="button"
            disabled
            className="rounded-md border border-(--fr-rule) px-3 py-1.5 text-(color:--fr-muted) opacity-60"
          >
            Publish
          </button>
        </div>
      </div>

      <p className="fr-chrome mt-2 text-right text-xs text-(color:--fr-muted)">
        Saving arrives in M2 and publishing in M3. Nothing you write here is stored.
      </p>

      <div className="mt-10">
        <label htmlFor="entry-title" className="sr-only">
          Title (optional)
        </label>
        <input
          id="entry-title"
          className="fr-title-input"
          type="text"
          placeholder="Untitled"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          autoComplete="off"
        />

        <label htmlFor="entry-body" className="sr-only">
          Entry
        </label>
        <textarea
          id="entry-body"
          className="fr-writing mt-6"
          placeholder="Start with whatever is on your mind."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
      </div>

      <p className="fr-chrome mt-4 text-sm text-(color:--fr-muted)" aria-live="polite">
        {words} {words === 1 ? 'word' : 'words'}
      </p>

      <details className="fr-chrome mt-12 border-t border-(--fr-rule) pt-4">
        <summary className="cursor-pointer py-2 text-sm text-(color:--fr-muted)">Entry details</summary>

        <div className="mt-6 grid gap-8 text-sm">
          <div>
            <label htmlFor="entry-type" className="mb-2 block text-(color:--fr-muted)">
              Type
            </label>
            <select
              id="entry-type"
              className="fr-field sm:w-64"
              value={entryType}
              onChange={(e) => {
                const next = e.target.value;
                if (isEntryType(next)) setEntryType(next);
              }}
            >
              {ENTRY_TYPES.map((t) => (
                <option key={t} value={t}>
                  {ENTRY_TYPE_LABELS[t]}
                </option>
              ))}
            </select>
          </div>

          <fieldset>
            <legend className="mb-2 text-(color:--fr-muted)">Who can read it</legend>
            <div className="grid gap-3">
              {VISIBILITIES.map((v) => (
                <label key={v} className="flex items-start gap-3">
                  <input
                    type="radio"
                    name="visibility"
                    value={v}
                    checked={visibility === v}
                    onChange={() => setVisibility(v)}
                    className="mt-1 accent-(--fr-accent)"
                  />
                  <span>
                    {VISIBILITY_LABELS[v].label}
                    <span className="block text-(color:--fr-muted)">{VISIBILITY_LABELS[v].hint}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div>
            <label htmlFor="entry-tags" className="mb-2 block text-(color:--fr-muted)">
              Tags (optional, separated by commas)
            </label>
            <input
              id="entry-tags"
              className="fr-field"
              type="text"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              autoComplete="off"
            />
          </div>

          <div>
            <p className="mb-2 text-(color:--fr-muted)">Attachments</p>
            <div className="flex flex-wrap gap-3">
              <button type="button" disabled className="rounded-md border border-(--fr-rule) px-3 py-1.5 opacity-60">
                Add photo
              </button>
              <button type="button" disabled className="rounded-md border border-(--fr-rule) px-3 py-1.5 opacity-60">
                Add audio recording
              </button>
            </div>
            <p className="mt-2 text-(color:--fr-muted)">Attachments are not available yet.</p>
          </div>
        </div>
      </details>
    </div>
  );
};

const JournalEditor = () => {
  const { id } = useParams<{ id: string }>();
  const entry = id ? getEntryById(id) : undefined;

  if (id && !entry) {
    return (
      <JournalEmptyState
          heading="h1"
        title="Entry not found"
        description="There is no entry with that id in the mock data."
        action={{ to: journalPaths.archive, label: 'Open the archive' }}
      />
    );
  }

  // `key` resets local state when navigating between entries.
  return <EditorSurface key={entry?.id ?? 'new'} entry={entry} />;
};

export default JournalEditor;
