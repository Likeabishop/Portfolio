import { useCallback, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { ApiError } from '../services/apiClient';
import { LoadError, LoadingNote } from '../components/AsyncStatus';
import JournalEmptyState from '../components/JournalEmptyState';
import { useAsyncData } from '../hooks/useAsyncData';
import { useDraftEditor, type SaveState } from '../hooks/useDraftEditor';
import { getEntry } from '../services/journalApi';
import type { EntryType, JournalEntry } from '../utils/types/journal.types';
import { ENTRY_TYPES, VISIBILITIES } from '../utils/types/journal.types';
import { ENTRY_TYPE_LABELS, VISIBILITY_LABELS, countWords } from '../utils/format';
import { journalPaths } from '../utils/paths';

const isEntryType = (value: string): value is EntryType => (ENTRY_TYPES as readonly string[]).includes(value);
const timeFormatter = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit' });
const statusLabel = (state: SaveState): string => {
  switch (state.kind) {
    case 'idle': return '';
    case 'unsaved': return 'Unsaved changes';
    case 'saving': return 'Saving…';
    case 'saved': return 'Saved ' + timeFormatter.format(state.at);
    case 'error': return state.message;
    case 'conflict': return 'This entry was changed elsewhere.';
  }
};


const EditorSurface = ({ entry }: { entry?: JournalEntry }) => {
  const { fields, update, saveState, saveNow, entryState, lifecycleBusy, changeLifecycle } =
    useDraftEditor(entry, (id) => {
      window.history.replaceState(window.history.state, '', journalPaths.editEntry(id));
    });

  const [lifecycleError, setLifecycleError] = useState<string | null>(null);

  const words = countWords(fields.content);
  const failed = saveState.kind === 'error';
  const conflict = saveState.kind === 'conflict';
  const busy = saveState.kind === 'saving';

  const published = entryState?.status === 'PUBLISHED';

  const handleLifecycle = async () => {
    setLifecycleError(null);

    try {
      await changeLifecycle(published ? 'unpublish' : 'publish');
    } catch (error) {
      setLifecycleError(
        error instanceof Error ? error.message : 'The publishing action failed.',
      );
    }
  };

  const publicUrl =
    entryState?.status === 'PUBLISHED' &&
    entryState.slug &&
    entryState.visibility !== 'PRIVATE'
      ? journalPaths.entry(entryState.slug)
      : null;

  return <div className="fr-editor">
    <h1 className="sr-only">{entry ? 'Edit entry' : 'New entry'}</h1>

    <div className="fr-chrome flex flex-wrap items-center justify-between gap-3 text-sm">
      <Link to={journalPaths.manage} className="fr-link py-2 text-(color:--fr-muted)">
        Back to dashboard
      </Link>

      <div className="flex flex-wrap items-center gap-3">
        <span role="status" aria-live="polite" className="text-(color:--fr-muted)">
          {statusLabel(saveState)}
        </span>

        {failed && (
          <button type="button" onClick={() => void saveNow()}
            className="fr-link text-(color:--fr-accent)">
            Retry
          </button>
        )}

        <button type="button" onClick={() => void saveNow()}
          disabled={busy || conflict || lifecycleBusy}
          className="rounded-md border border-(--fr-rule) px-3 py-1.5 text-(color:--fr-ink) hover:bg-(--fr-wash) disabled:opacity-60">
          Save draft
        </button>

        <button
          type="button"
          onClick={() => void handleLifecycle()}
          disabled={conflict || lifecycleBusy}
          className="rounded-md border border-(--fr-rule) px-3 py-1.5 text-(color:--fr-ink) hover:bg-(--fr-wash) disabled:opacity-60"
        >
          {lifecycleBusy
            ? 'Processing...'
            : published
              ? 'Unpublish'
              : 'Publish'}
        </button>
      </div>
    </div>

    {lifecycleError && (
      <p role="alert" className="mt-4 rounded-md border border-(--fr-rule) bg-(--fr-wash) px-4 py-3 text-sm">
        {lifecycleError}
      </p>
    )}

    {publicUrl && (
      <div className="mt-4 rounded-md border border-(--fr-rule) px-4 py-3 text-sm">
        <p className="text-(color:--fr-muted)">Published article</p>
        <Link to={publicUrl} target="_blank" rel="noopener noreferrer"
          className="fr-link mt-1 block break-all text-(color:--fr-accent)">
          {window.location.origin + publicUrl}
        </Link>
      </div>
    )}

    {conflict && (
      <p role="alert" className="mt-4 rounded-md border border-(--fr-rule) bg-(--fr-wash) px-4 py-3 text-sm">
        Another tab or device saved a newer version. Autosave has stopped so nothing is overwritten.{' '}
        <button type="button" onClick={() => window.location.reload()}
          className="fr-link text-(color:--fr-accent)">
          Reload the latest version
        </button>. Copy any unsaved text first.
      </p>
    )}

    <p className="fr-chrome mt-2 text-right text-xs text-(color:--fr-muted)">
      Drafts save automatically.
      {published ? ' This entry is published.' : ' Publish when you are ready.'}
    </p>

    <div className="mt-10">
      <label htmlFor="entry-title" className="sr-only">Title (optional)</label>
      <input id="entry-title" className="fr-title-input" type="text"
        placeholder="Untitled" value={fields.title}
        onChange={(event) => update({ title: event.target.value })}
        autoComplete="off" maxLength={200} />

      <label htmlFor="entry-body" className="sr-only">Entry</label>
      <textarea id="entry-body" className="fr-writing mt-6"
        placeholder="Start with whatever is on your mind."
        value={fields.content}
        onChange={(event) => update({ content: event.target.value })}
        maxLength={200000} />
    </div>

    <p className="fr-chrome mt-4 text-sm text-(color:--fr-muted)">
      {words} {words === 1 ? 'word' : 'words'}
    </p>

    <details className="fr-chrome mt-12 border-t border-(--fr-rule) pt-4">
      <summary className="cursor-pointer py-2 text-sm text-(color:--fr-muted)">
        Entry details
      </summary>

      <div className="mt-6 grid gap-8 text-sm">
        <div>
          <label htmlFor="entry-type" className="mb-2 block text-(color:--fr-muted)">
            Type
          </label>
          <select id="entry-type" className="fr-field sm:w-64"
            value={fields.entryType}
            onChange={(event) => {
              if (isEntryType(event.target.value)) {
                update({ entryType: event.target.value });
              }
            }}>
            {ENTRY_TYPES.map((entryType) => (
              <option key={entryType} value={entryType}>
                {ENTRY_TYPE_LABELS[entryType]}
              </option>
            ))}
          </select>
        </div>

        <fieldset>
          <legend className="mb-2 text-(color:--fr-muted)">
            Who can read it once published
          </legend>
          <div className="grid gap-3">
            {VISIBILITIES.map((visibility) => (
              <label key={visibility} className="flex items-start gap-3">
                <input type="radio" name="visibility" value={visibility}
                  checked={fields.visibility === visibility}
                  onChange={() => update({ visibility })}
                  className="mt-1 accent-(--fr-accent)" />
                <span>
                  {VISIBILITY_LABELS[visibility].label}
                  <span className="block text-(color:--fr-muted)">
                    {VISIBILITY_LABELS[visibility].hint}
                  </span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor="entry-tags" className="mb-2 block text-(color:--fr-muted)">
            Tags (optional, separated by commas, up to 10)
          </label>
          <input id="entry-tags" className="fr-field" type="text"
            value={fields.tags}
            onChange={(event) => update({ tags: event.target.value })}
            autoComplete="off" />
        </div>

        <div>
          <p className="mb-2 text-(color:--fr-muted)">Attachments</p>
          <div className="flex flex-wrap gap-3">
            <button type="button" disabled
              className="rounded-md border border-(--fr-rule) px-3 py-1.5 opacity-60">
              Add photo
            </button>
            <button type="button" disabled
              className="rounded-md border border-(--fr-rule) px-3 py-1.5 opacity-60">
              Add audio recording
            </button>
          </div>
          <p className="mt-2 text-(color:--fr-muted)">
            Attachments are not available yet.
          </p>
        </div>
      </div>
    </details>
  </div>;
};


const JournalEditor = () => {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const load = useCallback(() => id ? getEntry(id) : Promise.resolve(undefined), [id]);
  const { loading, data: entry, error, reload } = useAsyncData(load);

  if (loading) return <LoadingNote label="Opening entry…" />;
  if (error instanceof ApiError && (error.status === 404 || error.status === 400)) {
    return <JournalEmptyState heading="h1" title="Entry not found"
      description="There is no entry with that id." action={{ to: journalPaths.archive, label: 'Open the archive' }} />;
  }
  if (error !== undefined) return <LoadError error={error} onRetry={reload} />;
  return <EditorSurface key={entry?.id ?? location.key} entry={entry} />;
};

export default JournalEditor;
