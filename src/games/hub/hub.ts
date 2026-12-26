import {
  ACHIEVEMENT_INKS,
  renderAchievementTokenSvg,
  StudioProfileStore,
  type AchievementDef,
} from '../platform/achievements.ts';
import { identifyAnalyticsUser, trackGameEvent } from '../platform/analytics.ts';
import { getEasternDateKey, getPuzzleNumber } from '../platform/dailyClock.ts';
import {
  fetchHubDailyBoards,
  fetchPlayerCloudHubData,
  resolveFirebaseEnv,
  signInWithAppleWeb,
  signInWithGoogleWeb,
  signOutWeb,
  subscribeAuthProfile,
  syncStudioAchievementsToCloud,
  type HubRawBoardEntry,
  type ThreeTenProfile,
} from '../platform/firebase.ts';
import { renderHeaderAuth } from '../platform/headerAuth.ts';
import {
  formatLocalizedDate,
  formatLocalizedMonth,
  formatTierLabel,
  getCurrentLocale,
  getLocalizedWeekdayShorts,
  LOCALE_META,
  localizedPath,
  subscribeLocale,
  t,
} from '../platform/i18n.ts';
import { escapeHtml } from '../platform/profile.ts';
import {
  buildCombinedStandings,
  buildUnifiedTrophies,
  computeHubStats,
  HUB_GAME_IDS,
  HUB_TIER_KEYS,
  mergeHubCalendar,
  type CombinedStandingEntry,
  type HubCalendarMap,
  type HubDayGameRecord,
  type HubGameId,
  type HubTierKey,
  type UnifiedAchievementItem,
} from './hubCore.ts';

type HubTab = 'standings' | 'calendar' | 'trophies';
type GameFilter = 'all' | HubGameId;
type TrophyFilter = 'all' | 'studio' | HubGameId;

const GAME_META: Record<
  HubGameId,
  {
    name: string;
    color: string;
    href: string;
    icon: string;
    tiers: [string, string, string];
  }
> = {
  yass: {
    name: 'Y.A.S.S.',
    color: '#4f46e5',
    href: '/play/',
    icon: '/img/yass/icon-256.webp',
    tiers: ['1-Suit', '2-Suit', '4-Suit'],
  },
  yarp: {
    name: 'Y.A.R.P.',
    color: '#0284c7',
    href: '/yarp/',
    icon: '/img/yarp/icon.svg',
    tiers: ['Easy', 'Medium', 'Hard'],
  },
  yads: {
    name: 'Y.A.D.S.',
    color: '#0f766e',
    href: '/yads/',
    icon: '/img/yads/icon.svg',
    tiers: ['Easy', 'Medium', 'Hard'],
  },
  yapp: {
    name: 'Y.A.P.P.',
    color: '#d97706',
    href: '/yapp/',
    icon: '/img/yapp/icon.svg',
    tiers: ['Easy', 'Medium', 'Hard'],
  },
};

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function formatReadableDate(dateKey: string): string {
  return formatLocalizedDate(dateKey, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

function formatShortEarnedDate(iso?: string): string {
  if (!iso) return t('stats_earned', { date: '' }).trim();
  const dt = new Date(iso);
  if (Number.isNaN(dt.getTime())) return t('stats_earned', { date: '' }).trim();
  return dt.toLocaleDateString(LOCALE_META[getCurrentLocale()].bcp47, {
    month: 'short',
    day: 'numeric',
  });
}

function formatMonthLabel(year: number, monthIndex0: number): string {
  return formatLocalizedMonth(year, monthIndex0);
}

function localizedTierLabels(gid: HubGameId): [string, string, string] {
  if (gid === 'yass') return GAME_META.yass.tiers;
  return [formatTierLabel('easy'), formatTierLabel('medium'), formatTierLabel('hard')];
}

function countDayGameWins(rec: HubDayGameRecord | undefined): number {
  if (!rec) return 0;
  let n = 0;
  for (const k of HUB_TIER_KEYS) {
    if (rec[k]?.done) n += 1;
  }
  return n;
}

function parseInitialTab(): HubTab {
  const hash = (window.location.hash || '').replace('#', '').toLowerCase();
  if (hash === 'calendar' || hash === 'trophies' || hash === 'standings') return hash;
  return 'standings';
}

export function mountDailyHub(root: HTMLElement): void {
  const todayKey = getEasternDateKey();
  const puzzleNumber = getPuzzleNumber(todayKey);
  const [todayYear, todayMonth] = todayKey.split('-').map(Number);
  const studioStore = new StudioProfileStore();

  let activeTab: HubTab = parseInitialTab();
  let calFilter: GameFilter = 'all';
  let viewYear = todayYear;
  let viewMonth = todayMonth - 1; // 0-indexed
  let selectedDate = todayKey;
  let trophyFilter: TrophyFilter = 'all';
  let inspectingTrophy: UnifiedAchievementItem | null = null;
  let standingsFilter: GameFilter = 'all';
  let standingsTierIdx = 0;

  // Live Firebase state
  let authReady = false;
  let authBusy = false;
  let authError: string | null = null;
  let signInModalOpen = false;
  let activeProfile: ThreeTenProfile | null = null;

  let boardsLoading = true;
  let playerLoading = false;
  let yassRequiresAuth = true;

  let boards: Record<HubGameId, Record<HubTierKey, HubRawBoardEntry[]>> = {
    yass: { t1: [], t2: [], t3: [] },
    yarp: { t1: [], t2: [], t3: [] },
    yads: { t1: [], t2: [], t3: [] },
    yapp: { t1: [], t2: [], t3: [] },
  };
  let combinedRows: CombinedStandingEntry[] = [];

  // Initialize calendar & trophies immediately from local data so first paint is instant
  let calendar: HubCalendarMap = mergeHubCalendar({ todayKey });
  let stats = computeHubStats(calendar, todayKey);
  let trophies: UnifiedAchievementItem[] = buildUnifiedTrophies({
    earnedWebIds: studioStore.getState().earnedIds,
    stats,
    yassCatalog: [],
    yassProgress: {},
    todayKey,
  }).items;

  let loadSeq = 0;

  async function refreshAllData(): Promise<void> {
    const reqId = ++loadSeq;
    const uid = activeProfile?.uid ?? null;
    boardsLoading = true;
    playerLoading = Boolean(uid);
    render();

    const [boardRes, playerRes] = await Promise.all([
      fetchHubDailyBoards({ dateKey: todayKey, currentUid: uid }),
      uid
        ? fetchPlayerCloudHubData({ uid, year: String(todayYear) })
        : Promise.resolve(null),
    ]);

    if (reqId !== loadSeq) return;

    boards = boardRes.boards;
    yassRequiresAuth = boardRes.yassRequiresAuth;
    boardsLoading = false;
    playerLoading = false;

    const perGameBoards: Array<{
      gameId: HubGameId;
      tierKey: HubTierKey;
      entries: HubRawBoardEntry[];
    }> = [];
    for (const gid of HUB_GAME_IDS) {
      for (const tk of HUB_TIER_KEYS) {
        perGameBoards.push({ gameId: gid, tierKey: tk, entries: boards[gid][tk] });
      }
    }

    combinedRows = buildCombinedStandings({
      serverStudioRows: boardRes.studioRows,
      perGameBoards,
      currentUid: uid,
    });

    // Extract current user's today Y.A.S.S. scores if present on today's DOTD boards
    const yassTodayScores: Partial<Record<HubTierKey, { score: number; detail: string }>> = {};
    if (uid) {
      for (const tk of HUB_TIER_KEYS) {
        const hit = boards.yass[tk].find((e) => e.uid === uid);
        if (hit) yassTodayScores[tk] = { score: hit.score, detail: hit.detail };
      }
    }

    calendar = mergeHubCalendar({
      todayKey,
      cloudCalendarDays: playerRes?.calendarDays,
      backfillDocs: playerRes?.backfillDocs,
      yassDotdDocs: playerRes?.yassDotdDocs,
      yassTodayScores,
    });

    stats = computeHubStats(calendar, todayKey);

    const localEarned = studioStore.getState().earnedIds;
    const mergedWebEarned: Record<string, string> = {
      ...localEarned,
      ...(playerRes?.cloudEarnedIds ?? {}),
    };

    const trophyRes = buildUnifiedTrophies({
      earnedWebIds: mergedWebEarned,
      stats,
      yassCatalog: playerRes?.yassCatalog ?? [],
      yassProgress: playerRes?.yassProgress ?? {},
      todayKey,
    });
    trophies = trophyRes.items;

    // Sync any newly earned local or derived studio achievements up to cloud
    if (uid) {
      const toSync: Record<string, string> = {};
      for (const [id, ts] of Object.entries({ ...mergedWebEarned, ...trophyRes.newlyDerivedStudioIds })) {
        if (!playerRes?.cloudEarnedIds?.[id]) toSync[id] = ts;
      }
      if (Object.keys(toSync).length > 0) {
        syncStudioAchievementsToCloud(uid, { ...mergedWebEarned, ...toSync });
      }
    }

    render();
  }

  async function doSignIn(provider: 'apple' | 'google'): Promise<void> {
    if (authBusy) return;
    authBusy = true;
    authError = null;
    render();
    try {
      if (provider === 'apple') await signInWithAppleWeb();
      else await signInWithGoogleWeb();
      signInModalOpen = false;
      trackGameEvent('sign_in_completed', { game_id: 'stats', provider });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Sign-in cancelled';
      if (!msg.includes('popup-closed-by-user')) authError = msg;
    } finally {
      authBusy = false;
      render();
    }
  }

  subscribeAuthProfile((profile, ready) => {
    const prevUid = activeProfile?.uid ?? null;
    authReady = ready;
    activeProfile = profile;
    identifyAnalyticsUser(profile?.uid ?? null, { provider: profile?.provider });
    if (ready && (profile?.uid ?? null) !== prevUid) {
      refreshAllData();
    } else if (ready && boardsLoading && loadSeq === 0) {
      refreshAllData();
    } else {
      render();
    }
  });

  // Trigger immediate initial load for public standings even before auth finishes
  trackGameEvent('game_viewed', { game_id: 'stats', tab: activeTab });
  refreshAllData();

  function renderTopBar(): string {
    const todayRec = calendar[todayKey];
    const earnedCount = trophies.filter((t) => Boolean(t.earnedAt)).length;
    const todayWins = HUB_GAME_IDS.reduce((s, g) => s + countDayGameWins(todayRec?.[g]), 0);
    const todayReadable = formatLocalizedDate(todayKey, {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
    });

    return `
      <header class="hub-top">
        <div class="hub-title-row">
          <div>
            <h1>${escapeHtml(t('stats_title'))}</h1>
            <span class="hub-date-sub">${escapeHtml(t('daily_num', { n: puzzleNumber }))} · ${escapeHtml(todayReadable)} · ${escapeHtml(t('stats_puzzles_done', { done: todayWins, total: 12 }))}</span>
          </div>
          <div class="hub-stats-inline">
            <span><strong>🔥 ${stats.currentStreak}</strong> ${escapeHtml(t('stats_streak'))}</span>
            <span class="hub-sep">·</span>
            <span><strong>${stats.totalWins}</strong> ${escapeHtml(t('stats_wins'))}</span>
            <span class="hub-sep">·</span>
            <span><strong>${earnedCount}/${trophies.length}</strong> ${escapeHtml(t('stats_trophies_lbl'))}</span>
          </div>
        </div>

        <div class="hub-today-games">
          ${HUB_GAME_IDS.map((gid) => {
            const meta = GAME_META[gid];
            const done = countDayGameWins(todayRec?.[gid]);
            const allDone = done === 3;
            return `
              <a class="hub-today-chip ${allDone ? 'is-complete' : ''}" href="${localizedPath(getCurrentLocale(), meta.href)}">
                <img src="${meta.icon}" alt="" width="22" height="22" />
                <strong>${meta.name}</strong>
                <div class="hub-chip-pips" aria-label="${done} of 3 complete">
                  ${HUB_TIER_KEYS.map((tk) => {
                    const t = todayRec?.[gid]?.[tk];
                    return `<span class="hub-pip ${t ? 'done' : ''}" style="--gcol:${meta.color};"></span>`;
                  }).join('')}
                </div>
              </a>
            `;
          }).join('')}
        </div>
      </header>
    `;
  }

  function renderSignInBanner(copy: string): string {
    if (!authReady || activeProfile) return '';
    return `
      <div class="hub-signin-banner">
        <span>${copy}</span>
        <button type="button" class="hub-signin-btn" id="btnHubSignIn">Sign In</button>
      </div>
    `;
  }

  function renderStandingsTab(): string {
    const env = resolveFirebaseEnv();
    const envTag = env === 'nonprod' ? ' · nonprod' : '';
    const tierKey = HUB_TIER_KEYS[standingsTierIdx] ?? 't1';

    return `
      <div class="hub-filter-bar" role="group" aria-label="${escapeHtml(t('stats_standings'))}">
        ${(['all', ...HUB_GAME_IDS] as GameFilter[])
          .map((f) => {
            const label = f === 'all' ? t('stats_all_games') : GAME_META[f].name;
            return `<button type="button" class="hub-pill ${standingsFilter === f ? 'active' : ''}" data-standings-filter="${f}">${escapeHtml(label)}</button>`;
          })
          .join('')}
      </div>

      ${
        standingsFilter === 'all'
          ? `
        <div class="hub-card">
          <div class="hub-section-head">
            <h2>${escapeHtml(t('stats_combined'))}${envTag}</h2>
            <span class="hub-muted-mono">${escapeHtml(t('stats_total_pts'))}</span>
          </div>
          ${
            boardsLoading
              ? `<div class="hub-empty-msg">${escapeHtml(t('loading_standings'))}</div>`
              : combinedRows.length === 0
                ? `<div class="hub-empty-msg">${escapeHtml(t('no_clears_yet'))}</div>`
                : `
                  <div class="hub-lb-list">
                    ${combinedRows
                      .slice(0, 30)
                      .map(
                        (row) => `
                          <div class="hub-lb-row ${row.isCurrentUser ? 'is-me' : ''}">
                            <div class="hub-lb-rank">${row.rank}</div>
                            ${
                              row.avatar
                                ? `<img class="hub-lb-avatar-img" src="${escapeHtml(row.avatar)}" alt="" width="32" height="32" referrerpolicy="no-referrer" />`
                                : `<div class="hub-lb-avatar">${escapeHtml(row.displayName.slice(0, 2).toUpperCase())}</div>`
                            }
                            <div class="hub-lb-info">
                              <div class="hub-lb-name">
                                ${escapeHtml(row.displayName)}
                                ${row.isCreator ? `<span class="hub-lab-badge">LAB</span>` : ''}
                              </div>
                              <div class="hub-lb-dots">
                                ${HUB_GAME_IDS.map(
                                  (gid) =>
                                    `<span class="hub-lb-dot ${row.gamesPlayed.includes(gid) ? 'on' : ''}" style="--gcol:${GAME_META[gid].color};" title="${GAME_META[gid].name}"></span>`
                                ).join('')}
                                <span class="hub-lb-puzzles">${escapeHtml(t('stats_puzzles_count', { done: row.winsCount, total: 12 }))}</span>
                              </div>
                            </div>
                            <div class="hub-lb-score">
                              <strong>${row.studioPts.toLocaleString()}</strong>
                            </div>
                          </div>
                        `
                      )
                      .join('')}
                  </div>
                `
          }
        </div>
      `
          : `
        <div class="hub-card">
          <div class="hub-section-head">
            <h2>${GAME_META[standingsFilter].name}</h2>
            <div class="hub-tier-tabs">
              ${localizedTierLabels(standingsFilter)
                .map(
                  (tl, idx) =>
                    `<button type="button" class="hub-tier-tab ${standingsTierIdx === idx ? 'active' : ''}" data-standings-tier="${idx}">${escapeHtml(tl)}</button>`
                )
                .join('')}
            </div>
          </div>
          ${
            standingsFilter === 'yass' && yassRequiresAuth
              ? `<div class="hub-empty-msg">
                   ${escapeHtml(t('stats_yass_signin'))}
                   <div style="margin-top:10px;"><button type="button" class="hub-signin-btn" id="btnYassBoardSignIn">${escapeHtml(t('sign_in'))}</button></div>
                 </div>`
              : boardsLoading
                ? `<div class="hub-empty-msg">${escapeHtml(t('loading_standings'))}</div>`
                : boards[standingsFilter][tierKey].length === 0
                  ? `<div class="hub-empty-msg">${escapeHtml(t('stats_no_scores_tier', { tier: localizedTierLabels(standingsFilter)[standingsTierIdx] }))}</div>`
                  : `
                    <div class="hub-lb-list">
                      ${boards[standingsFilter][tierKey]
                        .slice(0, 25)
                        .map((row, idx) => {
                          const isMe = Boolean(activeProfile && row.uid === activeProfile.uid);
                          return `
                            <div class="hub-lb-row ${isMe ? 'is-me' : ''}">
                              <div class="hub-lb-rank">${idx + 1}</div>
                              ${
                                row.avatar
                                  ? `<img class="hub-lb-avatar-img" src="${escapeHtml(row.avatar)}" alt="" width="32" height="32" referrerpolicy="no-referrer" />`
                                  : `<div class="hub-lb-avatar" style="background:${GAME_META[standingsFilter as HubGameId].color};">${escapeHtml(row.displayName.slice(0, 2).toUpperCase())}</div>`
                              }
                              <div class="hub-lb-info">
                                <div class="hub-lb-name">
                                  ${escapeHtml(row.displayName)}
                                  ${row.isCreator ? `<span class="hub-lab-badge">LAB</span>` : ''}
                                </div>
                                <div class="hub-lb-detail">${escapeHtml(row.detail)}</div>
                              </div>
                              <div class="hub-lb-score">
                                <strong>${row.score.toLocaleString()}</strong>
                              </div>
                            </div>
                          `;
                        })
                        .join('')}
                    </div>
                  `
          }
        </div>
      `
      }
    `;
  }

  function renderCalendarTab(): string {
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const firstDow = new Date(viewYear, viewMonth, 1).getDay();
    const isCurrentMonth = viewYear === todayYear && viewMonth === todayMonth - 1;
    const cells: string[] = [];

    for (let i = 0; i < firstDow; i++) {
      cells.push(`<div class="hub-cal-empty"></div>`);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const dk = `${viewYear}-${pad2(viewMonth + 1)}-${pad2(day)}`;
      const isFuture = dk > todayKey;
      const isToday = dk === todayKey;
      const isSelected = dk === selectedDate;
      const rec = calendar[dk];

      let innerHtml = '';
      let isFullDay = false;

      if (!isFuture && rec) {
        if (calFilter === 'all') {
          const playedGames = HUB_GAME_IDS.filter((g) => countDayGameWins(rec[g]) > 0);
          isFullDay = playedGames.length === 4;
          innerHtml = `
            <div class="hub-quad-dots">
              ${HUB_GAME_IDS.map((gid) => {
                const done = countDayGameWins(rec[gid]);
                return `<span class="hub-qdot ${done > 0 ? 'on' : 'off'}" style="--gcol:${GAME_META[gid].color};"></span>`;
              }).join('')}
            </div>
          `;
        } else {
          const gData = rec[calFilter];
          const done = countDayGameWins(gData);
          isFullDay = done === 3;
          innerHtml = `
            <div class="hub-tier-dots">
              ${HUB_TIER_KEYS.map((tk) => {
                const t = gData?.[tk];
                return `<span class="hub-tdot ${t ? 'on' : 'off'}" style="--gcol:${GAME_META[calFilter as HubGameId].color};"></span>`;
              }).join('')}
            </div>
          `;
        }
      }

      cells.push(`
        <button
          type="button"
          class="hub-cal-cell ${isToday ? 'is-today' : ''} ${isSelected ? 'is-selected' : ''} ${isFuture ? 'is-future' : ''} ${isFullDay ? 'is-full' : ''}"
          data-cal-date="${dk}"
          ${isFuture ? 'disabled' : ''}
        >
          <span class="hub-cal-num">${day}</span>
          ${innerHtml}
        </button>
      `);
    }

    const selRec = calendar[selectedDate];
    const isSelToday = selectedDate === todayKey;
    const shownGames = calFilter === 'all' ? [...HUB_GAME_IDS] : [calFilter];
    const selPuzzleNum = getPuzzleNumber(selectedDate);

    const detailRows = shownGames
      .map((gid) => {
        const meta = GAME_META[gid];
        const gData = selRec?.[gid];
        const done = countDayGameWins(gData);
        if (!isSelToday && done === 0 && calFilter === 'all') return '';

        return `
          <div class="hub-day-game">
            <div class="hub-day-game-head">
              <div class="hub-day-game-id">
                <img src="${meta.icon}" alt="" width="20" height="20" />
                <strong>${meta.name}</strong>
              </div>
              ${
                isSelToday && done < 3
                  ? `<a class="hub-play-link" href="${localizedPath(getCurrentLocale(), meta.href)}">${escapeHtml(t('play'))} →</a>`
                  : done === 3
                    ? `<span class="hub-all3-pill">3/3 ★</span>`
                    : ''
              }
            </div>
            <div class="hub-day-tiers">
              ${HUB_TIER_KEYS.map((tk, idx) => {
                const tRec = gData?.[tk];
                const label = localizedTierLabels(gid)[idx];
                if (!tRec) {
                  return `
                    <div class="hub-tier-slot empty">
                      <span class="hub-ts-name">${escapeHtml(label)}</span>
                      <span class="hub-ts-detail">${escapeHtml(isSelToday ? t('stats_open') : '—')}</span>
                    </div>
                  `;
                }
                return `
                  <div class="hub-tier-slot ${tRec.perfect ? 'perf' : 'done'}" style="--gcol:${meta.color};">
                    <span class="hub-ts-name">${escapeHtml(label)}</span>
                    ${tRec.score > 0 ? `<span class="hub-ts-score">${tRec.score.toLocaleString()}</span>` : `<span class="hub-ts-score">✓</span>`}
                    <span class="hub-ts-detail">${escapeHtml(tRec.detail)}</span>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `;
      })
      .filter(Boolean)
      .join('');

    const dowHeaders = getLocalizedWeekdayShorts()
      .map((d) => `<span>${escapeHtml(d)}</span>`)
      .join('');

    return `
      ${renderSignInBanner(t('stats_signin_title'))}
      <div class="hub-filter-bar" role="group" aria-label="${escapeHtml(t('stats_calendar'))}">
        ${(['all', ...HUB_GAME_IDS] as GameFilter[])
          .map((f) => {
            const label = f === 'all' ? t('stats_all_games') : GAME_META[f].name;
            return `<button type="button" class="hub-pill ${calFilter === f ? 'active' : ''}" data-cal-filter="${f}">${escapeHtml(label)}</button>`;
          })
          .join('')}
      </div>

      <div class="hub-cal-grid-wrap">
        <div class="hub-card">
          <div class="hub-cal-nav">
            <button type="button" class="hub-nav-btn" id="btnPrevMonth" aria-label="${escapeHtml(t('back'))}">‹</button>
            <h2>${escapeHtml(formatMonthLabel(viewYear, viewMonth))}</h2>
            <button type="button" class="hub-nav-btn" id="btnNextMonth" ${isCurrentMonth ? 'disabled' : ''} aria-label="${escapeHtml(t('next'))}">›</button>
          </div>

          <div class="hub-cal-dow">
            ${dowHeaders}
          </div>
          <div class="hub-cal-grid">
            ${cells.join('')}
          </div>

          ${
            calFilter === 'all'
              ? `
            <div class="hub-cal-legend">
              ${HUB_GAME_IDS.map(
                (g) =>
                  `<span><i style="background:${GAME_META[g].color};"></i>${GAME_META[g].name}</span>`
              ).join('')}
            </div>
          `
              : ''
          }
        </div>

        <div class="hub-card">
          <div class="hub-day-card-head">
            <h3>${escapeHtml(formatReadableDate(selectedDate))}</h3>
            <span class="hub-muted-mono">${selPuzzleNum > 0 ? `#${selPuzzleNum}` : ''}</span>
          </div>

          ${
            playerLoading
              ? `<div class="hub-day-empty">${escapeHtml(t('stats_syncing'))}</div>`
              : detailRows
                ? `<div class="hub-day-games">${detailRows}</div>`
                : `<div class="hub-day-empty">${escapeHtml(t('stats_not_played'))}</div>`
          }
        </div>
      </div>
    `;
  }

  function renderTrophiesTab(): string {
    const upNext = trophies.filter((t) => !t.earnedAt && t.progress).slice(0, 2);
    const filtered = trophies.filter((t) =>
      trophyFilter === 'all' ? true : t.scope === trophyFilter
    );
    const earnedInFilter = filtered.filter((t) => Boolean(t.earnedAt)).length;

    return `
      ${renderSignInBanner('Sign in to include your Y.A.S.S. trophies and sync across devices.')}
      ${
        upNext.length > 0
          ? `
        <div class="hub-upnext-row">
          ${upNext
            .map((t) => {
              const pct = t.progress
                ? Math.min(96, Math.max(8, Math.round((t.progress.current / t.progress.target) * 100)))
                : 0;
              return `
                <button type="button" class="hub-almost-item" data-inspect-trophy="${t.id}">
                  <div class="hub-almost-coin">${renderAchievementTokenSvg(t as AchievementDef, false, 44)}</div>
                  <div class="hub-almost-copy">
                    <div class="hub-almost-top">
                      <strong>${escapeHtml(t.name)}</strong>
                      <span>${escapeHtml(t.progress?.label ?? '')}</span>
                    </div>
                    <div class="hub-prog-bar"><div class="hub-prog-fill" style="width:${pct}%;background:${ACHIEVEMENT_INKS[t.category]};"></div></div>
                  </div>
                </button>
              `;
            })
            .join('')}
        </div>
      `
          : ''
      }

      <div class="hub-filter-bar" role="group" aria-label="${escapeHtml(t('stats_trophies'))}">
        ${(['all', 'studio', ...HUB_GAME_IDS] as TrophyFilter[])
          .map((f) => {
            const label =
              f === 'all'
                ? t('stats_all_filter')
                : f === 'studio'
                  ? t('stats_studio')
                  : GAME_META[f].name;
            return `<button type="button" class="hub-pill ${trophyFilter === f ? 'active' : ''}" data-trophy-filter="${f}">${escapeHtml(label)}</button>`;
          })
          .join('')}
        <span class="hub-filter-count">${earnedInFilter}/${filtered.length}</span>
      </div>

      ${
        filtered.length === 0
          ? `<div class="hub-card"><div class="hub-empty-msg">${escapeHtml(t('stats_locked'))}</div></div>`
          : `
        <div class="hub-trophy-grid">
          ${filtered
            .map((item) => {
              const earned = Boolean(item.earnedAt);
              return `
                <button type="button" class="hub-trophy-tile ${earned ? 'earned' : 'locked'}" data-inspect-trophy="${item.id}">
                  <div class="hub-trophy-svg">${renderAchievementTokenSvg(item as AchievementDef, earned, 64)}</div>
                  <div class="hub-trophy-name">${escapeHtml(item.name)}</div>
                  <div class="hub-trophy-sub">${escapeHtml(earned ? formatShortEarnedDate(item.earnedAt) : t('stats_locked'))}</div>
                </button>
              `;
            })
            .join('')}
        </div>
      `
      }
    `;
  }

  function renderInspectorModal(): string {
    if (!inspectingTrophy) return '';
    const t = inspectingTrophy;
    const earned = Boolean(t.earnedAt);
    const scopeLabel = t.scope === 'studio' ? 'Studio' : GAME_META[t.scope].name;
    return `
      <div class="hub-modal-backdrop" id="hubTrophyBackdrop" role="dialog" aria-modal="true" aria-label="Achievement details">
        <div class="hub-modal-card">
          <button type="button" class="hub-modal-close" id="btnCloseInspect" aria-label="Close">✕</button>
          <div class="hub-inspect-coin">${renderAchievementTokenSvg(t as AchievementDef, earned, 128)}</div>
          <span class="tag">${scopeLabel}</span>
          <h2>${escapeHtml(t.name)}</h2>
          <p class="hub-inspect-desc">${escapeHtml(earned ? t.flavor : t.criteria)}</p>
          ${
            earned
              ? `<div class="hub-inspect-earned">Earned ${formatShortEarnedDate(t.earnedAt)}</div>`
              : t.progress
                ? `<div class="hub-inspect-prog">
                     <span>${escapeHtml(t.progress.label)}</span>
                     <div class="hub-prog-bar"><div class="hub-prog-fill" style="width:${Math.min(96, Math.max(8, Math.round((t.progress.current / t.progress.target) * 100)))}%;background:${ACHIEVEMENT_INKS[t.category]};"></div></div>
                   </div>`
                : `<div class="hub-inspect-locked">Locked</div>`
          }
        </div>
      </div>
    `;
  }

  function renderSignInModal(): string {
    if (!signInModalOpen) return '';
    return `
      <div class="hub-modal-backdrop" id="hubSignInBackdrop" role="dialog" aria-modal="true" aria-label="Sign in">
        <div class="hub-modal-card">
          <button type="button" class="hub-modal-close" id="btnCloseSignIn" aria-label="Close">✕</button>
          <h2>Sign In</h2>
          <p class="hub-inspect-desc">Syncs your 4-game calendar, shared streaks, and trophies across devices.</p>
          ${authError ? `<div class="hub-auth-err">${escapeHtml(authError)}</div>` : ''}
          <div class="hub-auth-btns">
            <button type="button" class="hub-auth-btn apple" id="btnHubApple" ${authBusy ? 'disabled' : ''}>Sign in with Apple</button>
            <button type="button" class="hub-auth-btn google" id="btnHubGoogle" ${authBusy ? 'disabled' : ''}>Sign in with Google</button>
          </div>
        </div>
      </div>
    `;
  }

  function render(): void {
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
        signInModalOpen = true;
        render();
      },
      onOpenProfile: () => {
        window.location.href = localizedPath(getCurrentLocale(), '/yarp/');
      },
      onSignOut: async () => {
        await signOutWeb();
      },
    });

    if (authReady && !activeProfile) {
      root.innerHTML = `
        <div class="hub-shell wrap">
          <div class="hub-card" style="max-width:420px;margin:28px auto;text-align:center;padding:28px 22px;">
            <h1 style="margin:0 0 8px;font-size:1.55rem;">${escapeHtml(t('stats_title'))}</h1>
            <p class="hub-inspect-desc" style="margin-bottom:18px;">
              ${escapeHtml(t('stats_signin_title'))}
            </p>
            ${authError ? `<div class="hub-auth-err">${escapeHtml(authError)}</div>` : ''}
            <div class="hub-auth-btns">
              <button type="button" class="hub-auth-btn apple" id="btnHubApple" ${authBusy ? 'disabled' : ''}>${escapeHtml(t('sign_in_apple'))}</button>
              <button type="button" class="hub-auth-btn google" id="btnHubGoogle" ${authBusy ? 'disabled' : ''}>${escapeHtml(t('sign_in_google'))}</button>
            </div>
          </div>
        </div>
      `;
      root.querySelector('#btnHubApple')?.addEventListener('click', () => doSignIn('apple'));
      root.querySelector('#btnHubGoogle')?.addEventListener('click', () => doSignIn('google'));
      return;
    }

    root.innerHTML = `
      <div class="hub-shell wrap">
        ${renderTopBar()}

        <div class="hub-tabs" role="tablist" aria-label="${escapeHtml(t('stats_title'))}">
          <button type="button" class="hub-tab ${activeTab === 'standings' ? 'active' : ''}" data-hub-tab="standings" role="tab">${escapeHtml(t('stats_standings'))}</button>
          <button type="button" class="hub-tab ${activeTab === 'calendar' ? 'active' : ''}" data-hub-tab="calendar" role="tab">${escapeHtml(t('stats_calendar'))}</button>
          <button type="button" class="hub-tab ${activeTab === 'trophies' ? 'active' : ''}" data-hub-tab="trophies" role="tab">${escapeHtml(t('stats_trophies'))}</button>
        </div>

        <div class="hub-panel">
          ${
            activeTab === 'standings'
              ? renderStandingsTab()
              : activeTab === 'calendar'
                ? renderCalendarTab()
                : renderTrophiesTab()
          }
        </div>
      </div>
      ${renderInspectorModal()}
      ${renderSignInModal()}
    `;

    root.querySelectorAll<HTMLElement>('[data-hub-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = btn.dataset.hubTab as HubTab;
        activeTab = next;
        window.history.replaceState(null, '', `#${next}`);
        trackGameEvent('stats_tab_viewed', { game_id: 'stats', tab: next });
        render();
      });
    });

    const openSignIn = () => {
      authError = null;
      signInModalOpen = true;
      render();
    };
    root.querySelector('#btnHubSignIn')?.addEventListener('click', openSignIn);
    root.querySelector('#btnYassBoardSignIn')?.addEventListener('click', openSignIn);

    root.querySelector('#btnCloseSignIn')?.addEventListener('click', () => {
      signInModalOpen = false;
      render();
    });
    root.querySelector('#hubSignInBackdrop')?.addEventListener('click', (e) => {
      if ((e.target as HTMLElement).id === 'hubSignInBackdrop') {
        signInModalOpen = false;
        render();
      }
    });
    root.querySelector('#btnHubApple')?.addEventListener('click', () => doSignIn('apple'));
    root.querySelector('#btnHubGoogle')?.addEventListener('click', () => doSignIn('google'));

    root.querySelectorAll<HTMLElement>('[data-cal-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        calFilter = btn.dataset.calFilter as GameFilter;
        render();
      });
    });

    root.querySelector('#btnPrevMonth')?.addEventListener('click', () => {
      if (viewMonth === 0) {
        viewYear -= 1;
        viewMonth = 11;
      } else {
        viewMonth -= 1;
      }
      const lastDay = new Date(viewYear, viewMonth + 1, 0).getDate();
      selectedDate = `${viewYear}-${pad2(viewMonth + 1)}-${pad2(lastDay)}`;
      render();
    });

    root.querySelector('#btnNextMonth')?.addEventListener('click', () => {
      if (viewYear === todayYear && viewMonth === todayMonth - 1) return;
      if (viewMonth === 11) {
        viewYear += 1;
        viewMonth = 0;
      } else {
        viewMonth += 1;
      }
      selectedDate =
        viewYear === todayYear && viewMonth === todayMonth - 1
          ? todayKey
          : `${viewYear}-${pad2(viewMonth + 1)}-01`;
      render();
    });

    root.querySelectorAll<HTMLElement>('[data-cal-date]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const dk = btn.dataset.calDate;
        if (dk) {
          selectedDate = dk;
          render();
        }
      });
    });

    root.querySelectorAll<HTMLElement>('[data-trophy-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        trophyFilter = btn.dataset.trophyFilter as TrophyFilter;
        render();
      });
    });

    root.querySelectorAll<HTMLElement>('[data-inspect-trophy]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.inspectTrophy;
        inspectingTrophy = trophies.find((t) => t.id === id) ?? null;
        render();
      });
    });

    root.querySelector('#btnCloseInspect')?.addEventListener('click', () => {
      inspectingTrophy = null;
      render();
    });
    root.querySelector('#hubTrophyBackdrop')?.addEventListener('click', (e) => {
      if ((e.target as HTMLElement).id === 'hubTrophyBackdrop') {
        inspectingTrophy = null;
        render();
      }
    });

    root.querySelectorAll<HTMLElement>('[data-standings-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        standingsFilter = btn.dataset.standingsFilter as GameFilter;
        standingsTierIdx = 0;
        render();
      });
    });

    root.querySelectorAll<HTMLElement>('[data-standings-tier]').forEach((btn) => {
      btn.addEventListener('click', () => {
        standingsTierIdx = Number(btn.dataset.standingsTier) || 0;
        render();
      });
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (inspectingTrophy) {
      inspectingTrophy = null;
      render();
    } else if (signInModalOpen) {
      signInModalOpen = false;
      render();
    }
  });

  subscribeLocale(() => {
    render();
  });

  render();
}
