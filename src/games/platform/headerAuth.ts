import { identifyAnalyticsUser, trackGameEvent } from './analytics.ts';
import {
  signInWithAppleWeb,
  signInWithGoogleWeb,
  signOutWeb,
  subscribeAuthProfile,
  type ThreeTenProfile,
} from './firebase.ts';
import { subscribeLocale, t } from './i18n.ts';
import { escapeHtml } from './profile.ts';

export interface HeaderAuthUser {
  name: string;
  photoUrl?: string;
  nameIsGenerated?: boolean;
}

const SIGNIN_HINT_KEY = 'ttl_signed_in_hint_v1';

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
}

/**
 * Mounts the signed-in avatar/handle pill (or Sign in button) directly into
 * the site Header (`#ttl-header-auth`) across all pages.
 */
export function renderHeaderAuth(params: {
  user: HeaderAuthUser | null;
  authResolved?: boolean;
  onSignIn: () => void;
  onOpenProfile: () => void;
  onSignOut: () => void;
}): void {
  if (typeof document === 'undefined') return;
  const slot = document.getElementById('ttl-header-auth');
  if (!slot) return;

  if (params.user) {
    syncSignedInNavState(true);
    const avatar = params.user.photoUrl
      ? `<img class="ttl-hdr-avatar" src="${params.user.photoUrl}" alt="" width="24" height="24" referrerpolicy="no-referrer" />`
      : '';
    const badge = params.user.nameIsGenerated
      ? `<span class="ttl-hdr-edit-pill">${escapeHtml(t('edit'))}</span>`
      : `<span class="ttl-hdr-edit-icon" aria-hidden="true">✎</span>`;
    slot.innerHTML = `
      <span class="ttl-hdr-pill">
        <button type="button" class="ttl-hdr-profile-btn" id="ttlHdrProfileBtn" title="${escapeHtml(t('profile_title'))}">
          ${avatar}
          <span class="ttl-hdr-name">${escapeHtml(params.user.name)}</span>
          ${badge}
        </button>
        <button type="button" class="ttl-hdr-signout" id="ttlHdrSignOutBtn">${escapeHtml(t('sign_out'))}</button>
      </span>
    `;
    slot.querySelector('#ttlHdrProfileBtn')?.addEventListener('click', params.onOpenProfile);
    slot.querySelector('#ttlHdrSignOutBtn')?.addEventListener('click', params.onSignOut);
  } else {
    if (params.authResolved !== false) {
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
      trackGameEvent('sign_in_success', { game_id: 'hub', provider });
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
      onOpenProfile: () => {
        window.location.href = '/stats/';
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
    subscribeLocale(() => {
    renderBar();
    if (modalOpen) renderModal();
  });

  renderBar();
  });

  subscribeLocale(() => {
    renderBar();
    if (modalOpen) renderModal();
  });

  renderBar();
}
