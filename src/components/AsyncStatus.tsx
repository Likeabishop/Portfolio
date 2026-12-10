import { errorMessage } from '../utils/errors';

export const LoadingNote = ({ label = 'Loading…' }: { label?: string }) => (
  <p role="status" className="py-10 text-(color:--fr-muted)">{label}</p>
);

export const LoadError = ({ error, onRetry }: { error: unknown; onRetry: () => void }) => (
  <div role="alert" className="py-10">
    <p className="text-(color:--fr-ink)">{errorMessage(error)}</p>
    <button type="button" onClick={onRetry} className="fr-link mt-3 text-(color:--fr-accent)">
      Try again
    </button>
  </div>
);
