import type {
  EntryInput,
  EntryStatus,
  EntryType,
  JournalEntry,
  JournalEntrySummary,
  JournalMedia,
  MediaKind,
} from '../utils/types/journal.types';
import { apiRequest } from './apiClient';
import { authStore } from './authStore';

interface LoginResult {
  accessToken: string;
  tokenType: string;
  expiresAt: string;
}

export async function login(username: string, password: string): Promise<void> {
  const result = await apiRequest<LoginResult>('/api/auth/login', {
    method: 'POST',
    body: { username, password },
    auth: false,
  });
  authStore.signIn(result.accessToken, result.expiresAt);
}

export interface EntryFilters {
  status?: EntryStatus;
  type?: EntryType;
}

export function listEntries(filters: EntryFilters = {}): Promise<JournalEntrySummary[]> {
  const params = new URLSearchParams();
  if (filters.status) params.set('status', filters.status);
  if (filters.type) params.set('type', filters.type);
  const query = params.toString();
  return apiRequest<JournalEntrySummary[]>('/api/manage/entries' + (query ? '?' + query : ''));
}

export const getEntry = (id: string): Promise<JournalEntry> =>
  apiRequest<JournalEntry>('/api/manage/entries/' + encodeURIComponent(id));

export const createEntry = (input: EntryInput): Promise<JournalEntry> =>
  apiRequest<JournalEntry>('/api/manage/entries', {
    method: 'POST',
    body: input,
    signOutOn401: false,
  });

export const updateEntry = (id: string, input: EntryInput, version: number): Promise<JournalEntry> =>
  apiRequest<JournalEntry>('/api/manage/entries/' + encodeURIComponent(id), {
    method: 'PUT',
    body: { ...input, version },
    signOutOn401: false,
  });


/**
 * Public journal API.
 * These endpoints do not require authentication.
 */

export interface PublicEntryFilters {
  q?: string;
  tag?: string;
}

export function listPublicEntries(
  filters: PublicEntryFilters = {},
): Promise<JournalEntrySummary[]> {
  const params = new URLSearchParams();

  if (filters.q?.trim()) params.set('q', filters.q.trim());
  if (filters.tag?.trim()) params.set('tag', filters.tag.trim());

  const query = params.toString();

  return apiRequest<JournalEntrySummary[]>(
    '/api/public/entries' + (query ? '?' + query : ''),
    { auth: false },
  );
}

export function listPublicTags(): Promise<string[]> {
  return apiRequest<string[]>('/api/public/tags', {
    auth: false,
  });
}

export function getPublicEntry(slug: string): Promise<JournalEntry> {
  return apiRequest<JournalEntry>(
    '/api/public/entries/' + encodeURIComponent(slug),
    { auth: false },
  );
}

/**
 * Publishing lifecycle.
 * These endpoints require the author's JWT.
 */

export function publishEntry(id: string, version: number): Promise<JournalEntry> {
  return apiRequest<JournalEntry>(
    '/api/manage/entries/' + encodeURIComponent(id) + '/publish',
    {
      method: 'POST',
      body: { version },
      signOutOn401: false,
    },
  );
}

export function unpublishEntry(id: string, version: number): Promise<JournalEntry> {
  return apiRequest<JournalEntry>(
    '/api/manage/entries/' + encodeURIComponent(id) + '/unpublish',
    {
      method: 'POST',
      body: { version },
      signOutOn401: false,
    },
  );
}

/**
 * Journal media management.
 * These endpoints require the author's JWT.
 */
export async function uploadEntryMedia(
  entryId: string,
  kind: MediaKind,
  file: File,
  alt?: string,
  caption?: string,
): Promise<JournalMedia> {
  const formData = new FormData();

  formData.append('kind', kind);
  formData.append('file', file);

  if (alt?.trim()) formData.append('alt', alt.trim());
  if (caption?.trim()) formData.append('caption', caption.trim());

  return apiRequest<JournalMedia>(
    '/api/manage/entries/' + encodeURIComponent(entryId) + '/media',
    {
      method: 'POST',
      body: formData,
      signOutOn401: false,
    },
  );
}

export function deleteEntryMedia(mediaId: string): Promise<void> {
  return apiRequest<void>(
    '/api/manage/media/' + encodeURIComponent(mediaId),
    {
      method: 'DELETE',
      signOutOn401: false,
    },
  );
}