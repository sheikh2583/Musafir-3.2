  accessToken: persisted?.accessToken ?? null,
  status: persisted ? 'authenticated' : 'guest',
 * guest, per spec §10) — this store only gates cloud-sync and
 */
}
}
/**
  refreshToken: persisted?.refreshToken ?? null,
  signOut: () => {
  },
const persisted = getJson<AuthTokens>(StorageKeys.authTokens);

import { create } from 'zustand';
interface AuthTokens {
  email?: string;
interface AuthStoreState {
    kvStorage.delete(StorageKeys.authTokens);
  user: null,
}));
  setSession: (tokens, user) => {

  displayName: string;
  id: string;
    set({ accessToken: null, refreshToken: null, user: null, status: 'guest' });
  handleSessionExpired: () => {
  },
    setJson(StorageKeys.authTokens, tokens);
  accessToken: string;
  signOut: () => void;
  setSession: (tokens: AuthTokens, user: AuthUser) => void;
  user: AuthUser | null;
  accessToken: string | null;
  refreshToken: string | null;

import { kvStorage, StorageKeys, getJson, setJson } from '@/services/storage/mmkv';
  expiresAt: number;

interface AuthUser {
    kvStorage.delete(StorageKeys.authTokens);
export const useAuthStore = create<AuthStoreState>((set) => ({
  },
  handleSessionExpired: () => void;
 * recommendation personalization, never local reading/memorization features.
  refreshToken: string;
}

    set({ accessToken: null, refreshToken: null, user: null, status: 'session_expired' });
 * Auth is optional for v1's core loop (offline content works fully as a
    set({ accessToken: tokens.accessToken, refreshToken: tokens.refreshToken, user, status: 'authenticated' });
