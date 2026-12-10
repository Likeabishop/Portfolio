import { ApiError } from '../services/apiClient';

export const errorMessage = (error: unknown): string =>
  error instanceof ApiError ? error.message : 'Something went wrong.';
