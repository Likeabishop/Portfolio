/**
 * Tab-scoped authentication state for the Fragments authoring workspace.
 * The API remains the security boundary; this store only manages the browser session.
 */
const STORAGE_KEY = 'fragments.auth';

interface StoredAuth {
  token: string;
  expiresAt: string;
}

const listeners = new Set<() => void>();

const read = (): StoredAuth | null => {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const value: unknown = JSON.parse(raw);
    if (
      typeof value !== 'object' ||
      value === null ||
      typeof (value as StoredAuth).token !== 'string' ||
      typeof (value as StoredAuth).expiresAt !== 'string'
    ) return null;
    const auth = value as StoredAuth;
    return Date.parse(auth.expiresAt) > Date.now() ? auth : null;
  } catch {
    return null;
  }
};

const notify = () => listeners.forEach((listener) => listener());

export const authStore = {
  getToken: (): string | null => read()?.token ?? null,
  subscribe: (listener: () => void): (() => void) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  signIn: (token: string, expiresAt: string): void => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ token, expiresAt } satisfies StoredAuth));
    } catch {
      // Storage can be disabled by browser policy; subsequent reads behave as signed out.
    }
    notify();
  },
  signOut: (): void => {
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Nothing else to clear.
    }
    notify();
  },
};
