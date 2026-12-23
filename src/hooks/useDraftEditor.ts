import { useCallback, useEffect, useRef, useState } from 'react';
import { ApiError } from '../services/apiClient';
import { createEntry, publishEntry, unpublishEntry, updateEntry } from '../services/journalApi';
import type { EntryInput, EntryType, ExpressionFormat, JournalEntry, Visibility } from '../utils/types/journal.types';

export interface DraftFields {
  title: string;
  content: string;
  entryType: EntryType;
  expressionFormat: ExpressionFormat;
  visibility: Visibility;
  tags: string;
}

export type SaveState =
  | { kind: 'idle' }
  | { kind: 'unsaved' }
  | { kind: 'saving' }
  | { kind: 'saved'; at: Date }
  | { kind: 'error'; message: string }
  | { kind: 'conflict' };

const AUTOSAVE_DELAY_MS = 1500;
const RETRY_DELAY_MS = 8000;
const MAX_TAGS = 10;
const MAX_TAG_LENGTH = 40;
const EMPTY_FIELDS: DraftFields = {
  title: '',
  content: '',
  entryType: 'REFLECTION',
  expressionFormat: 'WRITTEN',
  visibility: 'PRIVATE',
  tags: '',
};

export const fieldsFromEntry = (entry: JournalEntry): DraftFields => ({
  title: entry.title ?? '',
  content: entry.content,
  entryType: entry.entryType,
  expressionFormat: entry.expressionFormat ?? 'WRITTEN',
  visibility: entry.visibility,
  tags: entry.tags.join(', '),
});

export const parseTags = (value: string): string[] =>
  value.split(',').map((tag) => tag.trim().slice(0, MAX_TAG_LENGTH)).filter(Boolean).slice(0, MAX_TAGS);

const toInput = (fields: DraftFields): EntryInput => ({
  title: fields.title.trim() ? fields.title : null,
  content: fields.content,
  entryType: fields.entryType,
  expressionFormat: fields.expressionFormat,
  visibility: fields.visibility,
  tags: parseTags(fields.tags),
});
const snapshot = (fields: DraftFields): string => JSON.stringify(toInput(fields));
const isBlank = (fields: DraftFields): boolean => !fields.title.trim() && !fields.content.trim();


/** Serializes writes and uses the server's version field to prevent lost updates. */

/** Serializes writes and uses the server's version field to prevent lost updates. */
class DraftSaver {
  private id: string | null;
  private version: number | null;
  private lastSaved: string;
  private latest: DraftFields;
  private savedAt: Date | null = null;
  private inFlight: Promise<void> | null = null;
  private stopped = false;
  private timer: ReturnType<typeof setTimeout> | undefined;

  private readonly emit: (state: SaveState) => void;
  private readonly onCreated: (id: string) => void;

  constructor(
    initial: JournalEntry | undefined,
    emit: (state: SaveState) => void,
    onCreated: (id: string) => void,
  ) {
    this.emit = emit;
    this.onCreated = onCreated;

    this.id = initial?.id ?? null;
    this.version = initial?.version ?? null;
    this.latest = initial ? fieldsFromEntry(initial) : EMPTY_FIELDS;
    this.lastSaved = snapshot(this.latest);
  }


  edit(fields: DraftFields): void {
    this.latest = fields;
    if (this.stopped) return;
    this.emit({ kind: 'unsaved' });
    this.schedule(AUTOSAVE_DELAY_MS);
  }

  async flush(): Promise<string | null> {
    this.clearTimer();
    if (this.inFlight) await this.inFlight;
    if (this.hasUnsavedChanges()) await this.save();

    return !this.stopped && !this.hasUnsavedChanges() ? this.id : null;
  }

  hasUnsavedChanges(): boolean {
    return !this.stopped && snapshot(this.latest) !== this.lastSaved &&
      !(this.id === null && isBlank(this.latest));
  }

  dispose(): void {
    this.clearTimer();
    // Best effort only: browsers may terminate a page before this request completes.
    if (this.hasUnsavedChanges()) void this.save();
  }

  private schedule(delay: number): void {
    this.clearTimer();
    this.timer = setTimeout(() => { void this.save(); }, delay);
  }

  private clearTimer(): void {
    if (this.timer !== undefined) clearTimeout(this.timer);
    this.timer = undefined;
  }

  private async save(): Promise<void> {
    if (this.stopped) return;
    if (this.inFlight) {
      await this.inFlight;
      if (this.hasUnsavedChanges()) await this.save();
      return;
    }

    const sent = snapshot(this.latest);
    if (sent === this.lastSaved || (this.id === null && isBlank(this.latest))) {
      this.emit(this.savedAt ? { kind: 'saved', at: this.savedAt } : { kind: 'idle' });
      return;
    }

    const input = toInput(this.latest);
    this.emit({ kind: 'saving' });
    const operation = (async () => {
      try {
        const entry = this.id === null || this.version === null
          ? await createEntry(input)
          : await updateEntry(this.id, input, this.version);
        if (this.id === null) {
          this.id = entry.id;
          this.onCreated(entry.id);
        }
        this.version = entry.version;
        this.lastSaved = sent;
        // Keep the editor's lifecycle state synchronised with the server.
        this.savedAt = new Date();
        if (snapshot(this.latest) !== sent) {
          this.emit({ kind: 'unsaved' });
          this.schedule(AUTOSAVE_DELAY_MS);
        } else {
          this.emit({ kind: 'saved', at: this.savedAt });
        }
      } catch (error) {
        this.handleFailure(error);
      }
    })();
    this.inFlight = operation;
    try {
      await operation;
    } finally {
      this.inFlight = null;
    }
  }

  private handleFailure(error: unknown): void {
    if (error instanceof ApiError && error.status === 409) {
      this.stopped = true;
      this.clearTimer();
      this.emit({ kind: 'conflict' });
      return;
    }
    if (error instanceof ApiError && error.status === 401) {
      this.emit({
        kind: 'error',
        message: 'Your session has ended. Your text remains in this editor. Copy it before signing in again.',
      });
      return;
    }
    const message = error instanceof ApiError ? error.message : 'Could not save.';
    this.emit({ kind: 'error', message });
    if (!(error instanceof ApiError) || error.status === 0 || error.status >= 500) {
      this.schedule(RETRY_DELAY_MS);
    }
  }

  async changeLifecycle(action: 'publish' | 'unpublish'): Promise<JournalEntry> {
  await this.flush();

  if (this.stopped) {
    throw new Error('Resolve the version conflict before continuing.');
  }

  if (this.hasUnsavedChanges()) {
    throw new Error('Your latest changes have not been saved.');
  }

  if (!this.id || this.version === null) {
    throw new Error('Save the entry before publishing.');
  }

  const entry = action === 'publish'
    ? await publishEntry(this.id, this.version)
    : await unpublishEntry(this.id, this.version);

  this.version = entry.version;
  this.lastSaved = snapshot(this.latest);
  this.savedAt = new Date();

  this.emit({ kind: 'saved', at: this.savedAt });

  return entry;
}
}


export function useDraftEditor(
  initial: JournalEntry | undefined,
  onCreated: (id: string) => void,
) {
  const [fields, setFields] = useState<DraftFields>(() =>
    initial ? fieldsFromEntry(initial) : EMPTY_FIELDS
  );
  const [saveState, setSaveState] = useState<SaveState>({ kind: 'idle' });
  const [entryState, setEntryState] = useState<JournalEntry | undefined>(initial);
  const [lifecycleBusy, setLifecycleBusy] = useState(false);
  const [saver] = useState(() => new DraftSaver(initial, setSaveState, onCreated));
  const latest = useRef(fields);

  useEffect(() => () => saver.dispose(), [saver]);

  useEffect(() => {
    const warn = (event: BeforeUnloadEvent) => {
      if (saver.hasUnsavedChanges()) event.preventDefault();
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [saver]);

  const update = useCallback((patch: Partial<DraftFields>) => {
    const next = { ...latest.current, ...patch };
    latest.current = next;
    setFields(next);
    saver.edit(next);
  }, [saver]);

  const saveNow = useCallback(async (): Promise<string | null> => {
    return await saver.flush();
  }, [saver]);

  const changeLifecycle = useCallback(async (
    action: 'publish' | 'unpublish',
  ) => {
    setLifecycleBusy(true);
    try {
      const updated = await saver.changeLifecycle(action);
      setEntryState(updated);
      return updated;
    } finally {
      setLifecycleBusy(false);
    }
  }, [saver]);

  return {
    fields,
    update,
    saveState,
    saveNow,
    entryState,
    lifecycleBusy,
    changeLifecycle,
  };
}
