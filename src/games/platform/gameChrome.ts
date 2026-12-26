import { getCurrentLocale, localizedPath, t, type TranslationKey } from './i18n.ts';
import { escapeHtml } from './profile.ts';

/**
 * Shared game-header chrome for Three Ten Labs web games:
 *  - Crisp minimal SVG sound icon (replaces OS emoji 🔊/🔇)
 *  - Game Switcher dropdown anchored on the game icon + title (`Y.A.R.P. ▾` / `Y.A.D.S. ▾`)
 */

export type ActiveGameId = 'yarp' | 'yads' | 'yapp';

interface SwitcherGame {
  id: 'yass' | 'yarp' | 'yads' | 'yapp';
  num: string;
  name: string;
  taglineKey: TranslationKey;
  href: string | null;
  icon: string | null;
}

const CATALOG_GAMES: readonly SwitcherGame[] = [
  {
    id: 'yass',
    num: '01',
    name: 'Y.A.S.S.',
    taglineKey: 'game_yass_sub',
    href: '/play/',
    icon: '/img/yass/icon-256.webp',
  },
  {
    id: 'yarp',
    num: '02',
    name: 'Y.A.R.P.',
    taglineKey: 'game_yarp_sub',
    href: '/yarp/',
    icon: '/img/yarp/icon.svg',
  },
  {
    id: 'yads',
    num: '03',
    name: 'Y.A.D.S.',
    taglineKey: 'game_yads_sub',
    href: '/yads/',
    icon: '/img/yads/icon.svg',
  },
  {
    id: 'yapp',
    num: '04',
    name: 'Y.A.P.P.',
    taglineKey: 'game_yapp_sub',
    href: '/yapp/',
    icon: '/img/yapp/icon.svg',
  },
];

export function renderSoundIconSvg(muted: boolean): string {
  if (muted) {
    return `<svg class="ttl-sound-svg" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>`;
  }
  return `<svg class="ttl-sound-svg" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;
}

export function renderGameSwitcherMenu(currentId: ActiveGameId, open: boolean): string {
  if (!open) return '';
  return `
    <div class="ttl-switcher-menu" id="ttlSwitcherMenu" role="menu" aria-label="Switch Three Ten Labs game">
      <div class="ttl-switcher-kicker">Yet Another Games</div>
      ${CATALOG_GAMES.map((g) => {
        const isCurrent = g.id === currentId;
        const iconHtml = g.icon
          ? `<img class="ttl-sw-icon" src="${g.icon}" alt="" width="30" height="30" />`
          : `<span class="ttl-sw-icon placeholder">${g.num}</span>`;
        if (!g.href) {
          return `
            <div class="ttl-sw-item disabled" role="menuitem" aria-disabled="true">
              ${iconHtml}
              <div class="ttl-sw-copy">
                <div class="ttl-sw-name">${g.name}</div>
                <div class="ttl-sw-sub">${escapeHtml(t(g.taglineKey))}</div>
              </div>
              <span class="ttl-sw-badge">${escapeHtml(t('soon'))}</span>
            </div>
          `;
        }
        const targetHref = localizedPath(getCurrentLocale(), g.href);
        return `
          <a class="ttl-sw-item ${isCurrent ? 'current' : ''}" href="${targetHref}" role="menuitem" ${isCurrent ? 'aria-current="page"' : ''}>
            ${iconHtml}
            <div class="ttl-sw-copy">
              <div class="ttl-sw-name">${g.name}</div>
              <div class="ttl-sw-sub">${escapeHtml(t(g.taglineKey))}</div>
            </div>
            ${isCurrent ? `<span class="ttl-sw-badge active">${escapeHtml(t('playing'))}</span>` : `<span class="ttl-sw-arrow" aria-hidden="true">→</span>`}
          </a>
        `;
      }).join('')}
    </div>
  `;
}

export const CHEVRON_DOWN_SVG = `<svg class="ttl-sw-chev" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="5 7.5 10 12.5 15 7.5"/></svg>`;

/** Minimal open-book guide icon (replaces literal `?` text before "How to Play"). */
export const GUIDE_ICON_SVG = `<svg class="ttl-guide-svg" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`;

export const PAUSE_ICON_SVG = `<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>`;

export const PLAY_ICON_SVG = `<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>`;

const APPLE_BADGE_SVG = `<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M16.36 12.76c-.02-2.06 1.68-3.05 1.76-3.1-.96-1.4-2.45-1.59-2.98-1.61-1.26-.13-2.47.75-3.11.75-.64 0-1.63-.73-2.68-.71-1.38.02-2.66.8-3.37 2.04-1.44 2.5-.37 6.2 1.03 8.23.69.99 1.5 2.11 2.58 2.07 1.04-.04 1.43-.67 2.68-.67 1.25 0 1.61.67 2.7.65 1.12-.02 1.82-1.01 2.5-2.01.79-1.15 1.11-2.27 1.13-2.33-.02-.01-2.22-.85-2.24-3.31zM14.3 6.32c.57-.69.96-1.65.85-2.61-.82.03-1.82.55-2.41 1.24-.53.61-.99 1.59-.86 2.53.92.07 1.85-.47 2.42-1.16z"/></svg>`;

const GOOGLE_BADGE_SVG = `<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29A7.25 7.25 0 0 1 4.89 12c0-.8.14-1.57.38-2.29V6.62H1.29A11.99 11.99 0 0 0 0 12c0 1.94.46 3.77 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>`;

const ACCOUNT_BADGE_SVG = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 20c1.6-3.6 4.4-5.4 8-5.4s6.4 1.8 8 5.4"/></svg>`;

/**
 * Renders the private sign-in provider & account strip inside the Edit Profile modal.
 */
export function renderSignedInAccountStrip(
  provider: 'apple' | 'google' | 'other',
  email: string
): string {
  const icon =
    provider === 'apple'
      ? APPLE_BADGE_SVG
      : provider === 'google'
        ? GOOGLE_BADGE_SVG
        : ACCOUNT_BADGE_SVG;
  const label = provider === 'apple' ? 'Apple' : provider === 'google' ? 'Google' : 'Account';
  const cleanEmail = email.trim();
  return `
    <div class="ttl-account-strip">
      <span class="ttl-account-badge">${icon}<span>${label}</span></span>
      <span class="ttl-account-email" title="${escapeHtml(cleanEmail || label)}">${
        cleanEmail ? escapeHtml(cleanEmail) : escapeHtml(t('signed_in_with', { provider: label }))
      }</span>
    </div>
  `;
}

/**
 * Uniform leaderboard badge text across all games:
 * hides "prod" in production, keeps "nonprod" clearly flagged in non-prod.
 */
export function formatLeaderboardBadge(live: boolean, env: 'prod' | 'nonprod'): string {
  if (!live) return t('offline');
  return env === 'prod' ? t('global') : `${t('global')} · ${env}`;
}

export function renderHowToPlayLabel(): string {
  return `${GUIDE_ICON_SVG}<span class="ttl-guide-full">${escapeHtml(t('how_to_play'))}</span><span class="ttl-guide-short">${escapeHtml(t('guide'))}</span>`;
}

export interface SwitchConfirmState {
  isDaily: boolean;
  currentTierLabel: string;
  destLabel: string;
  actionLabel: string;
  wasPaused: boolean;
  onConfirm: () => void;
}

export function renderSwitchConfirmModal(pending: SwitchConfirmState | null): string {
  if (!pending) return '';
  const heading = pending.isDaily ? t('switch_daily_title') : t('switch_free_title');
  const body = pending.isDaily
    ? t('switch_daily_body', { tier: pending.currentTierLabel })
    : t('switch_free_body');

  return `
    <div class="ttl-confirm-backdrop" id="switchConfirmBackdrop" role="dialog" aria-modal="true" aria-labelledby="ttlConfirmTitle">
      <div class="ttl-confirm-card">
        <h2 id="ttlConfirmTitle">${escapeHtml(heading)}</h2>
        <p>${escapeHtml(body)}</p>
        <div class="ttl-confirm-actions">
          <button type="button" class="ttl-confirm-btn primary" id="btnConfirmKeepPlaying">${escapeHtml(t('keep_playing'))}</button>
          <button type="button" class="ttl-confirm-btn secondary" id="btnConfirmProceed">${escapeHtml(pending.actionLabel)}</button>
        </div>
      </div>
    </div>
  `;
}

/**
 * The Daily tab's label, sized for its widest form. Signed-out players see "🔒 Daily #N";
 * the lock disappears once sign-in resolves, which used to shrink both mode buttons a
 * moment after the page loaded. Both forms sit in one grid cell and only the current one
 * is visible, so the button is the same width either way.
 */
export function renderDailyTabLabel(label: string, locked: boolean): string {
  const safe = escapeHtml(label);
  return `<span class="ttl-stable-label"><span${locked ? '' : ' class="is-off" aria-hidden="true"'}>🔒 ${safe}</span><span${locked ? ' class="is-off" aria-hidden="true"' : ''}>${safe}</span></span>`;
}
