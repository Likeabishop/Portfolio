import { authStore } from './authStore';

const rawBase: unknown = import.meta.env.VITE_FRAGMENTS_API_URL;

export const API_BASE_URL =
  typeof rawBase === 'string' && rawBase.trim() !== ''
    ? rawBase.trim().replace(/\/+$/, '')
    : null;

export const isApiConfigured = API_BASE_URL !== null;

export class ApiError extends Error {
  readonly status: number;
  readonly retryAfterSeconds: number | null;

  constructor(
    status: number,
    message: string,
    retryAfterSeconds: number | null = null,
  ) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.retryAfterSeconds = retryAfterSeconds;
  }
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  body?: unknown;
  auth?: boolean;
  signOutOn401?: boolean;
}

const problemDetail = (value: unknown): string | null =>
  typeof value === 'object' &&
  value !== null &&
  typeof (value as { detail?: unknown }).detail === 'string'
    ? (value as { detail: string }).detail
    : null;

export async function apiRequest<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  if (!API_BASE_URL) {
    throw new ApiError(0, 'The Fragments API is not configured.');
  }

  const {
    method = 'GET',
    body,
    auth = true,
    signOutOn401 = true,
  } = options;

  const isFormData =
    typeof FormData !== 'undefined' && body instanceof FormData;

  const headers: Record<string, string> = {
    Accept: 'application/json',
  };

  if (body !== undefined && !isFormData) {
    headers['Content-Type'] = 'application/json';
  }

  if (auth) {
    const token = authStore.getToken();

    if (!token) {
      throw new ApiError(401, 'Your session has expired. Sign in again.');
    }

    headers.Authorization = 'Bearer ' + token;
  }

  let response: Response;

  try {
    response = await fetch(API_BASE_URL + path, {
      method,
      headers,
      body:
        body === undefined
          ? undefined
          : isFormData
            ? (body as FormData)
            : JSON.stringify(body),
    });
  } catch {
    throw new ApiError(0, 'Could not reach the server. Check your connection.');
  }

  if (response.ok) {
    if (response.status === 204) {
      return undefined as T;
    }

    return (await response.json()) as T;
  }

  const problem: unknown = await response.json().catch(() => null);

  if (response.status === 401 && auth && signOutOn401) {
    authStore.signOut();
  }

  const retry = Number(response.headers.get('Retry-After'));

  throw new ApiError(
    response.status,
    problemDetail(problem) ??
      'The server returned an error (' + response.status + ').',
    Number.isFinite(retry) && retry > 0 ? retry : null,
  );
}