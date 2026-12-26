/**
 * Remembers who was signed in, so the next page can draw the account button before
 * Firebase has finished restoring the session.
 *
 * Every page of the site is a full page load. Firebase Auth restores the session
 * from IndexedDB asynchronously, and the profile then needs a Firestore read, so for
 * a few hundred milliseconds on every page the header had no user and drew
 * "Sign in" before switching back to the avatar (Mike, 2026-12-26: "why does it show
 * logged out on every menu click").
 */

export interface CachedHeaderUser {
  name: string;
  photoUrl?: string;
  nameIsGenerated?: boolean;
}

export const SIGNIN_HINT_KEY = 'ttl_signed_in_hint_v1';
export const HEADER_USER_KEY = 'ttl_header_user_v1';

export type HeaderAuthView =
  | { kind: 'user'; user: CachedHeaderUser; fromCache: boolean }
  | { kind: 'pending' }
  | { kind: 'signin' };

/**
 * What the header slot should show.
 *
 * - A known user always wins.
 * - Until auth has resolved, show the remembered user if there is one; if the last
 *   page was signed in but we have no remembered profile, show nothing rather than
 *   a "Sign in" that is about to disappear.
 * - Only a resolved "nobody" (or a visitor who was never signed in) shows Sign in.
 */
export function headerAuthView(params: {
  user: CachedHeaderUser | null;
  authResolved: boolean;
  cached: CachedHeaderUser | null;
  hintSignedIn: boolean;
}): HeaderAuthView {
  if (params.user) return { kind: 'user', user: params.user, fromCache: false };
  if (!params.authResolved) {
    if (params.cached) return { kind: 'user', user: params.cached, fromCache: true };
    if (params.hintSignedIn) return { kind: 'pending' };
  }
  return { kind: 'signin' };
}

export function parseCachedHeaderUser(raw: string | null): CachedHeaderUser | null {
  if (!raw) return null;
  try {
    const v = JSON.parse(raw) as Partial<CachedHeaderUser> | null;
    if (!v || typeof v.name !== 'string' || !v.name.trim()) return null;
    return {
      name: v.name,
      photoUrl: typeof v.photoUrl === 'string' && v.photoUrl ? v.photoUrl : undefined,
      nameIsGenerated: v.nameIsGenerated === true,
    };
  } catch {
    return null;
  }
}

export function readCachedHeaderUser(): CachedHeaderUser | null {
  try {
    return parseCachedHeaderUser(localStorage.getItem(HEADER_USER_KEY));
  } catch {
    return null;
  }
}

export function readSignedInHint(): boolean {
  try {
    return localStorage.getItem(SIGNIN_HINT_KEY) === '1';
  } catch {
    return false;
  }
}

export function writeCachedHeaderUser(user: CachedHeaderUser | null): void {
  try {
    if (user) {
      localStorage.setItem(
        HEADER_USER_KEY,
        JSON.stringify({ name: user.name, photoUrl: user.photoUrl, nameIsGenerated: user.nameIsGenerated === true })
      );
    } else {
      localStorage.removeItem(HEADER_USER_KEY);
    }
  } catch {
    // ignore private browsing errors
  }
}
