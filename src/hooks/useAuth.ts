import { useSyncExternalStore } from 'react';
import { authStore } from '../services/authStore';

export function useAuth() {
  const token = useSyncExternalStore(authStore.subscribe, authStore.getToken, () => null);
  return { signedIn: token !== null, signOut: authStore.signOut };
}
