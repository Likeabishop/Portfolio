import type {
  EntryInput,
  EntryStatus,
  EntryType,
  JournalEntry,
  JournalEntrySummary,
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

export function listPublicEntries(): Promise<JournalEntrySummary[]> {
  return apiRequest<JournalEntrySummary[]>('/api/public/entries', {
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
