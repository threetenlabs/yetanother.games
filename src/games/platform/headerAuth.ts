import { identifyAnalyticsUser, trackGameEvent } from './analytics.ts';
import {
  signInWithAppleWeb,
  signInWithGoogleWeb,
  signOutWeb,
  subscribeAuthProfile,
  type ThreeTenProfile,
} from './firebase.ts';
import { getCurrentLocale, localizedPath, subscribeLocale, t } from './i18n.ts';
import { escapeHtml } from './profile.ts';
import {
  SIGNIN_HINT_KEY,
  headerAuthView,
  readCachedHeaderUser,
  readSignedInHint,
  writeCachedHeaderUser,
} from './headerAuthCache.ts';

export interface HeaderAuthUser {
  name: string;
  photoUrl?: string;
  nameIsGenerated?: boolean;
}

export function syncSignedInNavState(isSignedIn: boolean): void {
  if (typeof document === 'undefined') return;
  if (isSignedIn) {
    document.documentElement.dataset.ttlSignedIn = '1';
  } else {
    delete document.documentElement.dataset.ttlSignedIn;
  }
  try {
    if (isSignedIn) localStorage.setItem(SIGNIN_HINT_KEY, '1');
    else localStorage.removeItem(SIGNIN_HINT_KEY);
  } catch {
    // ignore private browsing errors
  }
  if (!isSignedIn) writeCachedHeaderUser(null);
}

let accountMenuOpen = false;
let accountMenuDismissBound = false;

function bindAccountMenuDismiss(): void {
  if (accountMenuDismissBound || typeof document === 'undefined') return;
  accountMenuDismissBound = true;
  const close = () => {
    if (!accountMenuOpen) return;
    accountMenuOpen = false;
    const slot = document.getElementById('ttl-header-auth');
    slot?.querySelector('.ttl-acct-menu')?.setAttribute('hidden', '');
    slot?.querySelector('#ttlHdrProfileBtn')?.setAttribute('aria-expanded', 'false');
  };
  document.addEventListener('click', (e) => {
    if (!(e.target as HTMLElement | null)?.closest?.('#ttl-header-auth')) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
}

/**
 * Mounts the signed-in account button (or Sign in button) directly into the site
 * Header (`#ttl-header-auth`) across all pages.
 *
 * Signed in, the avatar opens a small menu: Stats, Edit profile (where the page has
 * a profile editor) and Sign out. Stats used to be reachable only from the site's
 * tab row, where on a phone it sat past the right edge of the scrolling tabs, so
 * signed-in players never saw it (Mike, 2026-12-26).
 */
export function renderHeaderAuth(params: {
  user: HeaderAuthUser | null;
  authResolved?: boolean;
  onSignIn: () => void;
  /** Opens the page's own profile editor; leave out where there is none. */
  onOpenProfile?: () => void;
  onSignOut: () => void;
}): void {
  if (typeof document === 'undefined') return;
  const slot = document.getElementById('ttl-header-auth');
  if (!slot) return;

  const authResolved = params.authResolved !== false;
  const view = headerAuthView({
    user: params.user,
    authResolved,
    cached: params.user || authResolved ? null : readCachedHeaderUser(),
    hintSignedIn: !params.user && !authResolved && readSignedInHint(),
  });

  if (view.kind === 'pending') {
    // Signed in on the last page, profile not remembered yet: wait, don't flash Sign in.
    accountMenuOpen = false;
    slot.innerHTML = '';
    return;
  }

  if (view.kind === 'user') {
    const user = view.user;
    if (!view.fromCache) {
      syncSignedInNavState(true);
      writeCachedHeaderUser(user);
    }
    bindAccountMenuDismiss();
    const avatar = user.photoUrl
      ? `<img class="ttl-hdr-avatar" src="${escapeHtml(user.photoUrl)}" alt="" width="24" height="24" referrerpolicy="no-referrer" />`
      : `<span class="ttl-hdr-initial" aria-hidden="true">${escapeHtml(Array.from(user.name.trim())[0]?.toUpperCase() ?? '?')}</span>`;
    const badge = user.nameIsGenerated
      ? `<span class="ttl-hdr-edit-pill">${escapeHtml(t('edit'))}</span>`
      : '';
    const statsHref = localizedPath(getCurrentLocale(), '/stats/');
    slot.innerHTML = `
      <span class="ttl-hdr-pill">
        <button type="button" class="ttl-hdr-profile-btn" id="ttlHdrProfileBtn" aria-label="${escapeHtml(user.name)}" aria-haspopup="menu" aria-expanded="${accountMenuOpen ? 'true' : 'false'}">
          ${avatar}
          <span class="ttl-hdr-name">${escapeHtml(user.name)}</span>
          ${badge}
          <svg class="ttl-acct-chev" viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="5 7.5 10 12.5 15 7.5"/></svg>
        </button>
        <div class="ttl-acct-menu" role="menu" ${accountMenuOpen ? '' : 'hidden'}>
          <a class="ttl-acct-item" role="menuitem" href="${statsHref}">${escapeHtml(t('nav_stats'))}</a>
          ${
            params.onOpenProfile
              ? `<button type="button" class="ttl-acct-item" role="menuitem" id="ttlHdrEditProfile">${escapeHtml(t('profile_title'))}</button>`
              : ''
          }
          <button type="button" class="ttl-acct-item" role="menuitem" id="ttlHdrSignOutBtn">${escapeHtml(t('sign_out'))}</button>
        </div>
      </span>
    `;
    const menu = slot.querySelector<HTMLElement>('.ttl-acct-menu');
    const trigger = slot.querySelector<HTMLElement>('#ttlHdrProfileBtn');
    trigger?.addEventListener('click', () => {
      accountMenuOpen = !accountMenuOpen;
      menu?.toggleAttribute('hidden', !accountMenuOpen);
      trigger.setAttribute('aria-expanded', accountMenuOpen ? 'true' : 'false');
    });
    const closeMenu = () => {
      accountMenuOpen = false;
      menu?.setAttribute('hidden', '');
      trigger?.setAttribute('aria-expanded', 'false');
    };
    slot.querySelector('#ttlHdrEditProfile')?.addEventListener('click', () => {
      closeMenu();
      params.onOpenProfile?.();
    });
    slot.querySelector('#ttlHdrSignOutBtn')?.addEventListener('click', () => {
      closeMenu();
      params.onSignOut();
    });
  } else {
    accountMenuOpen = false;
    if (authResolved) {
      syncSignedInNavState(false);
    }
    slot.innerHTML = `
      <button type="button" class="ttl-hdr-signin" id="ttlHdrSignInBtn">${escapeHtml(t('sign_in'))}</button>
    `;
    slot.querySelector('#ttlHdrSignInBtn')?.addEventListener('click', params.onSignIn);
  }
}

/**
 * Lightweight header auth mount for non-game pages (e.g. homepage) so the
 * Sign in / Profile pill and auth-gated Stats nav link stay live everywhere.
 */
export function mountHomeHeaderAuth(): void {
  if (typeof document === 'undefined') return;
  let activeProfile: ThreeTenProfile | null = null;
  let authReady = false;
  let modalOpen = false;
  let authBusy = false;
  let authError: string | null = null;

  let modalHost: HTMLElement | null = null;

  function ensureModalHost(): HTMLElement {
    if (!modalHost) {
      modalHost = document.createElement('div');
      document.body.appendChild(modalHost);
    }
    return modalHost;
  }

  async function doSignIn(provider: 'apple' | 'google'): Promise<void> {
    if (authBusy) return;
    authBusy = true;
    authError = null;
    renderModal();
    try {
      if (provider === 'apple') await signInWithAppleWeb();
      else await signInWithGoogleWeb();
      modalOpen = false;
      trackGameEvent('sign_in_completed', { game_id: 'hub', provider });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Sign-in cancelled';
      if (!msg.includes('popup-closed-by-user')) authError = msg;
    } finally {
      authBusy = false;
      renderModal();
    }
  }

  function renderModal(): void {
    const host = ensureModalHost();
    if (!modalOpen) {
      host.innerHTML = '';
      return;
    }
    host.innerHTML = `
      <div class="ttl-confirm-backdrop" id="homeAuthBackdrop" role="dialog" aria-modal="true" aria-label="${escapeHtml(t('sign_in'))}">
        <div class="ttl-confirm-card">
          <h2>${escapeHtml(t('sign_in'))}</h2>
          <p>${escapeHtml(t('home_signin_body'))}</p>
          ${authError ? `<div style="color:#b91c1c;font-size:0.8rem;margin:-8px 0 12px;">${escapeHtml(authError)}</div>` : ''}
          <div class="ttl-confirm-actions">
            <button type="button" class="ttl-confirm-btn primary" id="btnHomeApple" ${authBusy ? 'disabled' : ''}>${escapeHtml(t('sign_in_apple'))}</button>
            <button type="button" class="ttl-confirm-btn secondary" id="btnHomeGoogle" ${authBusy ? 'disabled' : ''}>${escapeHtml(t('sign_in_google'))}</button>
            <button type="button" class="ttl-confirm-btn secondary" id="btnHomeCloseAuth" style="border-color:transparent;background:transparent;color:var(--muted);">${escapeHtml(t('cancel'))}</button>
          </div>
        </div>
      </div>
    `;
    host.querySelector('#btnHomeApple')?.addEventListener('click', () => doSignIn('apple'));
    host.querySelector('#btnHomeGoogle')?.addEventListener('click', () => doSignIn('google'));
    host.querySelector('#btnHomeCloseAuth')?.addEventListener('click', () => {
      modalOpen = false;
      renderModal();
    });
    host.querySelector('#homeAuthBackdrop')?.addEventListener('click', (e) => {
      if ((e.target as HTMLElement).id === 'homeAuthBackdrop') {
        modalOpen = false;
        renderModal();
      }
    });
  }

  function renderBar(): void {
    renderHeaderAuth({
      user: activeProfile
        ? {
            name: activeProfile.name,
            photoUrl: activeProfile.photoUrl,
            nameIsGenerated: activeProfile.nameIsGenerated,
          }
        : null,
      authResolved: authReady,
      onSignIn: () => {
        authError = null;
        modalOpen = true;
        renderModal();
      },
      onSignOut: async () => {
        await signOutWeb();
      },
    });
  }

  subscribeAuthProfile((profile, ready) => {
    activeProfile = profile;
    authReady = ready;
    identifyAnalyticsUser(profile?.uid ?? null, { provider: profile?.provider });
    renderBar();
  });

  subscribeLocale(() => {
    renderBar();
    if (modalOpen) renderModal();
  });

  renderBar();
}
