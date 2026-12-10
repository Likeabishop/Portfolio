import { useEffect, useState } from 'react';

interface Settled<T> {
  load: () => Promise<T>;
  nonce: number;
  data?: T;
  error?: unknown;
}

/** Runs a stable loader and ignores stale responses after dependency changes or unmount. */
export function useAsyncData<T>(load: () => Promise<T>) {
  const [nonce, setNonce] = useState(0);
  const [settled, setSettled] = useState<Settled<T> | null>(null);

  useEffect(() => {
    let cancelled = false;
    load().then(
      (data) => { if (!cancelled) setSettled({ load, nonce, data }); },
      (error: unknown) => { if (!cancelled) setSettled({ load, nonce, error }); },
    );
    return () => { cancelled = true; };
  }, [load, nonce]);

  const loading = settled === null || settled.load !== load || settled.nonce !== nonce;
  return {
    loading,
    data: loading ? undefined : settled.data,
    error: loading ? undefined : settled.error,
    reload: () => setNonce((value) => value + 1),
  };
}
