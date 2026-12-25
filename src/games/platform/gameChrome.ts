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
  tagline: string;
  href: string | null;
  icon: string | null;
}

const CATALOG_GAMES: readonly SwitcherGame[] = [
  {
    id: 'yass',
    num: '01',
    name: 'Y.A.S.S.',
    tagline: 'Spider Solitaire',
    href: '/play/',
    icon: '/img/yass/icon-256.webp',
  },
  {
    id: 'yarp',
    num: '02',
    name: 'Y.A.R.P.',
    tagline: 'Ricochet Puzzle',
    href: '/yarp/',
    icon: '/img/yarp/icon.svg',
  },
  {
    id: 'yads',
    num: '03',
    name: 'Y.A.D.S.',
    tagline: 'Dragon Solitaire',
    href: '/yads/',
    icon: '/img/yads/icon.svg',
  },
  {
    id: 'yapp',
    num: '04',
    name: 'Y.A.P.P.',
    tagline: 'Path Puzzle',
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
                <div class="ttl-sw-sub">${g.tagline}</div>
              </div>
              <span class="ttl-sw-badge">Soon</span>
            </div>
          `;
        }
        return `
          <a class="ttl-sw-item ${isCurrent ? 'current' : ''}" href="${g.href}" role="menuitem" ${isCurrent ? 'aria-current="page"' : ''}>
            ${iconHtml}
            <div class="ttl-sw-copy">
              <div class="ttl-sw-name">${g.name}</div>
              <div class="ttl-sw-sub">${g.tagline}</div>
            </div>
            ${isCurrent ? `<span class="ttl-sw-badge active">Playing</span>` : `<span class="ttl-sw-arrow" aria-hidden="true">→</span>`}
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

/**
 * Uniform leaderboard badge text across all games:
 * hides "prod" in production, keeps "nonprod" clearly flagged in non-prod.
 */
export function formatLeaderboardBadge(live: boolean, env: 'prod' | 'nonprod'): string {
  if (!live) return 'Offline';
  return env === 'prod' ? 'Global' : `Global · ${env}`;
}

export function renderHowToPlayLabel(): string {
  return `${GUIDE_ICON_SVG}<span class="ttl-guide-full">How to Play</span><span class="ttl-guide-short">Guide</span>`;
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
  const heading = pending.isDaily ? 'Switch puzzles?' : 'Leave current game?';
  const body = pending.isDaily
    ? `Your ${pending.currentTierLabel} Daily progress and timer will pause so you can finish it later.`
    : `Your current Free Play progress will be replaced.`;

  return `
    <div class="ttl-confirm-backdrop" id="switchConfirmBackdrop" role="dialog" aria-modal="true" aria-labelledby="ttlConfirmTitle">
      <div class="ttl-confirm-card">
        <h2 id="ttlConfirmTitle">${heading}</h2>
        <p>${body}</p>
        <div class="ttl-confirm-actions">
          <button type="button" class="ttl-confirm-btn primary" id="btnConfirmKeepPlaying">Keep Playing</button>
          <button type="button" class="ttl-confirm-btn secondary" id="btnConfirmProceed">${pending.actionLabel}</button>
        </div>
      </div>
    </div>
  `;
}
