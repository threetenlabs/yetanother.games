import {
  ACHIEVEMENTS,
  type AchievementCategory,
  type AchievementDef,
} from '../platform/achievements.ts';
import { formatElapsed, getPreviousDateKey } from '../platform/dailyClock.ts';
import {
  DailyStore,
  type DailyTierCompletion,
  type DifficultyTier,
  type StorageLike,
} from '../platform/dailyStore.ts';

export type HubGameId = 'yass' | 'yarp' | 'yads' | 'yapp';
export type HubTierKey = 't1' | 't2' | 't3';

export interface HubTierRecord {
  done: boolean;
  perfect: boolean;
  score: number;
  detail: string;
}

export type HubDayGameRecord = Record<HubTierKey, HubTierRecord | null>;
export type HubCalendarMap = Record<string, Partial<Record<HubGameId, HubDayGameRecord>>>;

export interface RawWebCalendarEntry {
  score: number;
  moves: number;
  optimal: number;
  elapsedSec: number;
  resets?: number;
  perfect?: boolean;
}

export interface RawYassDotdDoc {
  date: string;
  completedSuits?: { '1'?: boolean; '2'?: boolean; '4'?: boolean };
}

export interface RawGameBoardEntry {
  uid: string;
  displayName: string;
  avatar: string;
  score: number;
  detail: string;
  isCreator: boolean;
  perfect?: boolean;
}

export interface CombinedStandingEntry {
  rank: number;
  uid: string;
  displayName: string;
  avatar: string;
  studioPts: number;
  winsCount: number;
  gamesPlayed: HubGameId[];
  isCurrentUser: boolean;
  isCreator: boolean;
}

export interface UnifiedAchievementItem {
  id: string;
  scope: 'studio' | HubGameId;
  name: string;
  category: AchievementCategory;
  criteria: string;
  flavor: string;
  motif: AchievementDef['motif'];
  cartouche?: string;
  earnedAt?: string;
  progress?: { current: number; target: number; label: string };
}

export interface RawYassAchievementDef {
  id: string;
  name: string;
  description: string;
  achievedDescription?: string;
  category?: string;
  order?: number;
}

export interface RawYassAchievementProgress {
  id: string;
  unlocked: boolean;
  unlockedAt?: string;
}

export const HUB_GAME_IDS: readonly HubGameId[] = ['yass', 'yarp', 'yads', 'yapp'];
export const HUB_TIER_KEYS: readonly HubTierKey[] = ['t1', 't2', 't3'];

const TIER_TO_KEY: Record<DifficultyTier, HubTierKey> = {
  easy: 't1',
  medium: 't2',
  hard: 't3',
};

const STUDIO_POINT_CEILING: Record<HubGameId, Record<HubTierKey, number>> = {
  yass: { t1: 5000, t2: 5000, t3: 5000 },
  yarp: { t1: 12000, t2: 18000, t3: 24000 },
  yads: { t1: 15500, t2: 19500, t3: 25500 },
  yapp: { t1: 10500, t2: 16500, t3: 23500 },
};

/**
 * Normalizes any game/tier score to 100..1,000 Studio Points so all 4 games weigh equally
 * on the Combined Daily Standings (max 12,000/day across all 12 daily puzzles).
 */
export function computeStudioPoints(
  gameId: HubGameId,
  tierKey: HubTierKey,
  rawScore: number
): number {
  const ceiling = STUDIO_POINT_CEILING[gameId][tierKey];
  if (!Number.isFinite(rawScore) || rawScore <= 0) return 100;
  return Math.max(100, Math.min(1000, Math.round((rawScore / ceiling) * 1000)));
}

export function tierToHubKey(tier: DifficultyTier): HubTierKey {
  return TIER_TO_KEY[tier];
}

export function formatWebTierRecord(
  gameId: 'yarp' | 'yads' | 'yapp',
  raw: RawWebCalendarEntry
): HubTierRecord {
  if (gameId === 'yarp') {
    const perfect = raw.perfect ?? raw.moves <= raw.optimal;
    return {
      done: true,
      perfect,
      score: raw.score,
      detail: perfect ? 'Optimal' : `${raw.moves}/${raw.optimal} · ${formatElapsed(raw.elapsedSec)}`,
    };
  }
  if (gameId === 'yads') {
    const perfect = raw.perfect ?? raw.moves <= raw.optimal;
    return {
      done: true,
      perfect,
      score: raw.score,
      detail: perfect ? 'Under Par' : `${raw.moves}m · ${formatElapsed(raw.elapsedSec)}`,
    };
  }
  const perfect = raw.perfect ?? (raw.moves === 0 && (raw.resets ?? 0) === 0);
  return {
    done: true,
    perfect,
    score: raw.score,
    detail: perfect ? 'Flawless' : formatElapsed(raw.elapsedSec),
  };
}

function emptyDayGame(): HubDayGameRecord {
  return { t1: null, t2: null, t3: null };
}

/**
 * Merges cloud calendar, backfilled puzzleDaily docs, local DailyStores, and live
 * Y.A.S.S. dealOfTheDay history into a single unified 4-game calendar map.
 */
export function mergeHubCalendar(params: {
  cloudCalendarDays?: Record<
    string,
    Partial<Record<'yarp' | 'yads' | 'yapp', Partial<Record<DifficultyTier, RawWebCalendarEntry>>>>
  >;
  backfillDocs?: Array<{
    gameId: 'yarp' | 'yads' | 'yapp';
    dateKey: string;
    tiers: Partial<Record<DifficultyTier, DailyTierCompletion>>;
  }>;
  yassDotdDocs?: RawYassDotdDoc[];
  yassTodayScores?: Partial<Record<HubTierKey, { score: number; detail: string }>>;
  todayKey?: string;
  localStorage?: StorageLike | null;
}): HubCalendarMap {
  const out: HubCalendarMap = {};

  const ensureGame = (dateKey: string, gameId: HubGameId): HubDayGameRecord => {
    if (!out[dateKey]) out[dateKey] = {};
    if (!out[dateKey][gameId]) out[dateKey][gameId] = emptyDayGame();
    return out[dateKey][gameId]!;
  };

  // 1. Cloud yearly calendar docs
  if (params.cloudCalendarDays) {
    for (const [dateKey, gamesObj] of Object.entries(params.cloudCalendarDays)) {
      if (!gamesObj || !/^\d{4}-\d{2}-\d{2}$/.test(dateKey)) continue;
      for (const gid of ['yarp', 'yads', 'yapp'] as const) {
        const tiers = gamesObj[gid];
        if (!tiers) continue;
        const dst = ensureGame(dateKey, gid);
        for (const tier of ['easy', 'medium', 'hard'] as const) {
          const entry = tiers[tier];
          if (entry && typeof entry.score === 'number') {
            dst[TIER_TO_KEY[tier]] = formatWebTierRecord(gid, entry);
          }
        }
      }
    }
  }

  // 2. Backfill from users/{uid}/puzzleDaily docs (pre-calendar solves)
  if (params.backfillDocs) {
    for (const doc of params.backfillDocs) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(doc.dateKey)) continue;
      const dst = ensureGame(doc.dateKey, doc.gameId);
      for (const tier of ['easy', 'medium', 'hard'] as const) {
        const entry = doc.tiers[tier];
        const key = TIER_TO_KEY[tier];
        if (entry && !dst[key]) {
          dst[key] = formatWebTierRecord(doc.gameId, entry);
        }
      }
    }
  }

  // 3. Local DailyStore fallback (instant display for today & recent local plays)
  if (params.localStorage !== null) {
    const storage =
      params.localStorage ?? (typeof localStorage !== 'undefined' ? localStorage : null);
    if (storage && params.todayKey) {
      // Check last 45 days locally for each web game
      let cursor = params.todayKey;
      for (let i = 0; i < 45; i++) {
        for (const gid of ['yarp', 'yads', 'yapp'] as const) {
          const store = new DailyStore(gid, { storage });
          const day = store.getDayCompletions(cursor);
          for (const tier of ['easy', 'medium', 'hard'] as const) {
            const rec = day[tier];
            if (!rec) continue;
            const dst = ensureGame(cursor, gid);
            const key = TIER_TO_KEY[tier];
            if (!dst[key]) {
              dst[key] = formatWebTierRecord(gid, rec);
            }
          }
        }
        cursor = getPreviousDateKey(cursor);
      }
    }
  }

  // 4. Y.A.S.S. live Deal of the Day cloud history (`users/{uid}/dealOfTheDay/{date}`)
  if (params.yassDotdDocs) {
    for (const doc of params.yassDotdDocs) {
      if (!doc.date || !/^\d{4}-\d{2}-\d{2}$/.test(doc.date) || !doc.completedSuits) continue;
      const cs = doc.completedSuits;
      if (!cs['1'] && !cs['2'] && !cs['4']) continue;
      const dst = ensureGame(doc.date, 'yass');
      if (cs['1'] && !dst.t1) dst.t1 = { done: true, perfect: false, score: 0, detail: 'Won' };
      if (cs['2'] && !dst.t2) dst.t2 = { done: true, perfect: false, score: 0, detail: 'Won' };
      if (cs['4'] && !dst.t3) dst.t3 = { done: true, perfect: false, score: 0, detail: 'Won' };
    }
  }

  // 5. Enrich today's Y.A.S.S. scores if present on today's DOTD leaderboards
  if (params.todayKey && params.yassTodayScores) {
    const hasAny = HUB_TIER_KEYS.some((k) => Boolean(params.yassTodayScores?.[k]));
    if (hasAny) {
      const dst = ensureGame(params.todayKey, 'yass');
      for (const k of HUB_TIER_KEYS) {
        const s = params.yassTodayScores[k];
        if (s) {
          dst[k] = { done: true, perfect: false, score: s.score, detail: s.detail || 'Won' };
        }
      }
    }
  }

  return out;
}

/**
 * Computes the unified 4-game shared streak & total daily puzzle wins from the calendar map.
 * A day counts toward the shared streak if ANY puzzle in ANY of the 4 games was won that day.
 */
export function computeHubStats(
  calendar: HubCalendarMap,
  todayKey: string
): {
  currentStreak: number;
  bestStreak: number;
  totalWins: number;
  activeDays: number;
  hasQuadDay: boolean;
  maxGamesInOneDay: number;
} {
  const activeDates: string[] = [];
  let totalWins = 0;
  let hasQuadDay = false;
  let maxGamesInOneDay = 0;

  for (const [dateKey, games] of Object.entries(calendar)) {
    let gamesOnDay = 0;
    for (const gid of HUB_GAME_IDS) {
      const rec = games[gid];
      if (!rec) continue;
      let gameWins = 0;
      for (const tk of HUB_TIER_KEYS) {
        if (rec[tk]?.done) gameWins += 1;
      }
      if (gameWins > 0) {
        gamesOnDay += 1;
        totalWins += gameWins;
      }
    }
    if (gamesOnDay > 0) {
      activeDates.push(dateKey);
      if (gamesOnDay > maxGamesInOneDay) maxGamesInOneDay = gamesOnDay;
      if (gamesOnDay >= 4) hasQuadDay = true;
    }
  }

  activeDates.sort();
  const dateSet = new Set(activeDates);

  // Current streak: consecutive days ending today (or yesterday if today isn't done yet)
  let currentStreak = 0;
  const yesterdayKey = getPreviousDateKey(todayKey);
  let cursor = dateSet.has(todayKey)
    ? todayKey
    : dateSet.has(yesterdayKey)
      ? yesterdayKey
      : '';
  while (cursor && dateSet.has(cursor)) {
    currentStreak += 1;
    cursor = getPreviousDateKey(cursor);
  }

  // Best streak across full history
  let bestStreak = 0;
  let run = 0;
  for (let i = 0; i < activeDates.length; i++) {
    const dk = activeDates[i];
    if (i > 0 && getPreviousDateKey(dk) === activeDates[i - 1]) {
      run += 1;
    } else {
      run = 1;
    }
    if (run > bestStreak) bestStreak = run;
  }

  return {
    currentStreak,
    bestStreak,
    totalWins,
    activeDays: activeDates.length,
    hasQuadDay,
    maxGamesInOneDay,
  };
}

/**
 * Combines today's live per-game leaderboards (Y.A.S.S. 1/2/4-suit + Y.A.R.P. + Y.A.D.S. + Y.A.P.P.)
 * and/or pre-aggregated `studio_{dateKey}` rows into one normalized 4-game Combined Daily Standings table.
 */
export function buildCombinedStandings(params: {
  serverStudioRows?: Array<{
    uid: string;
    displayName: string;
    avatar: string;
    studioPts: number;
    winsCount: number;
    gamesPlayed: string[];
    isCreator?: boolean;
  }>;
  perGameBoards: Array<{
    gameId: HubGameId;
    tierKey: HubTierKey;
    entries: RawGameBoardEntry[];
  }>;
  currentUid: string | null;
}): CombinedStandingEntry[] {
  const byUid = new Map<
    string,
    {
      uid: string;
      displayName: string;
      avatar: string;
      isCreator: boolean;
      puzzles: Map<string, number>;
      games: Set<HubGameId>;
    }
  >();

  // 1. Fold every live per-game board (includes Y.A.S.S. + Y.A.R.P. + Y.A.D.S. + Y.A.P.P.)
  for (const board of params.perGameBoards) {
    const puzzleKey = `${board.gameId}_${board.tierKey}`;
    for (const row of board.entries) {
      if (!row.uid) continue;
      let acc = byUid.get(row.uid);
      if (!acc) {
        acc = {
          uid: row.uid,
          displayName: row.displayName || 'Player',
          avatar: row.avatar || '',
          isCreator: Boolean(row.isCreator),
          puzzles: new Map(),
          games: new Set(),
        };
        byUid.set(row.uid, acc);
      }
      if (!acc.avatar && row.avatar) acc.avatar = row.avatar;
      if (row.isCreator) acc.isCreator = true;
      const pts = computeStudioPoints(board.gameId, board.tierKey, row.score);
      const prev = acc.puzzles.get(puzzleKey) ?? 0;
      if (pts > prev) acc.puzzles.set(puzzleKey, pts);
      acc.games.add(board.gameId);
    }
  }

  // 2. Also include anyone on serverStudioRows who may have fallen outside a single board's top list
  const out: CombinedStandingEntry[] = [];
  const seen = new Set<string>();

  for (const acc of byUid.values()) {
    seen.add(acc.uid);
    let studioPts = 0;
    for (const v of acc.puzzles.values()) studioPts += v;
    out.push({
      rank: 0,
      uid: acc.uid,
      displayName: acc.displayName,
      avatar: acc.avatar,
      studioPts,
      winsCount: acc.puzzles.size,
      gamesPlayed: HUB_GAME_IDS.filter((g) => acc.games.has(g)),
      isCurrentUser: Boolean(params.currentUid && acc.uid === params.currentUid),
      isCreator: acc.isCreator,
    });
  }

  if (params.serverStudioRows) {
    for (const srow of params.serverStudioRows) {
      if (!srow.uid || seen.has(srow.uid)) continue;
      out.push({
        rank: 0,
        uid: srow.uid,
        displayName: srow.displayName || 'Player',
        avatar: srow.avatar || '',
        studioPts: srow.studioPts,
        winsCount: srow.winsCount,
        gamesPlayed: HUB_GAME_IDS.filter((g) => srow.gamesPlayed.includes(g)),
        isCurrentUser: Boolean(params.currentUid && srow.uid === params.currentUid),
        isCreator: Boolean(srow.isCreator),
      });
    }
  }

  out.sort((a, b) => b.studioPts - a.studioPts || b.winsCount - a.winsCount);
  return out.map((r, i) => ({ ...r, rank: i + 1 }));
}

function normalizeYassCategory(cat?: string): AchievementCategory {
  if (
    cat === 'playful' ||
    cat === 'difficulty' ||
    cat === 'milestone' ||
    cat === 'skill' ||
    cat === 'daily'
  ) {
    return cat;
  }
  return 'milestone';
}

function motifForYassCategory(cat: AchievementCategory): AchievementDef['motif'] {
  switch (cat) {
    case 'difficulty':
      return 'shield';
    case 'skill':
      return 'compass';
    case 'daily':
      return 'crown';
    case 'playful':
      return 'bolt';
    default:
      return 'grid';
  }
}

/**
 * Merges live Y.A.S.S. achievements with web & studio achievements, auto-unlocks
 * studio milestones proved by the unified 4-game calendar, and computes "Up Next" progress bars.
 */
export function buildUnifiedTrophies(params: {
  earnedWebIds: Record<string, string>;
  stats: ReturnType<typeof computeHubStats>;
  yassCatalog: RawYassAchievementDef[];
  yassProgress: Record<string, RawYassAchievementProgress>;
  todayKey: string;
}): {
  items: UnifiedAchievementItem[];
  newlyDerivedStudioIds: Record<string, string>;
} {
  const derived: Record<string, string> = {};
  const stamp = `${params.todayKey}T12:00:00Z`;
  const has = (id: string) => Boolean(params.earnedWebIds[id]);

  // Auto-derive cross-game studio milestones from unified 4-game calendar history
  if (params.stats.bestStreak >= 3 && !has('studio_streak_3')) derived.studio_streak_3 = stamp;
  if (params.stats.bestStreak >= 7 && !has('studio_streak_7')) derived.studio_streak_7 = stamp;
  if (params.stats.bestStreak >= 14 && !has('studio_streak_14')) derived.studio_streak_14 = stamp;
  if (params.stats.maxGamesInOneDay >= 2 && !has('studio_polymath')) derived.studio_polymath = stamp;
  if (params.stats.maxGamesInOneDay >= 3 && !has('studio_hat_trick')) derived.studio_hat_trick = stamp;
  if (params.stats.hasQuadDay && !has('studio_quad_sweep')) derived.studio_quad_sweep = stamp;
  if (params.stats.totalWins >= 10 && !has('studio_10_dailies')) derived.studio_10_dailies = stamp;
  if (params.stats.totalWins >= 50 && !has('studio_50_dailies')) derived.studio_50_dailies = stamp;

  const mergedEarned = { ...params.earnedWebIds, ...derived };

  const progressFor = (
    id: string
  ): { current: number; target: number; label: string } | undefined => {
    if (mergedEarned[id]) return undefined;
    if (id === 'studio_streak_3')
      return { current: params.stats.currentStreak, target: 3, label: `${params.stats.currentStreak}/3 days` };
    if (id === 'studio_streak_7')
      return { current: params.stats.currentStreak, target: 7, label: `${params.stats.currentStreak}/7 days` };
    if (id === 'studio_streak_14')
      return { current: params.stats.currentStreak, target: 14, label: `${params.stats.currentStreak}/14 days` };
    if (id === 'studio_10_dailies')
      return { current: params.stats.totalWins, target: 10, label: `${params.stats.totalWins}/10 wins` };
    if (id === 'studio_50_dailies')
      return { current: params.stats.totalWins, target: 50, label: `${params.stats.totalWins}/50 wins` };
    return undefined;
  };

  const yassItems: UnifiedAchievementItem[] = params.yassCatalog
    .slice()
    .sort((a, b) => (a.order ?? 999) - (b.order ?? 999) || a.id.localeCompare(b.id))
    .map((def) => {
      const cat = normalizeYassCategory(def.category);
      const prog = params.yassProgress[def.id];
      return {
        id: `yass_${def.id}`,
        scope: 'yass',
        name: def.name,
        category: cat,
        criteria: def.description || 'Earn in Y.A.S.S.',
        flavor: def.achievedDescription || def.description || 'Earned in Y.A.S.S.',
        motif: motifForYassCategory(cat),
        earnedAt: prog?.unlocked ? (prog.unlockedAt || stamp) : undefined,
      };
    });

  const webItems: UnifiedAchievementItem[] = ACHIEVEMENTS.map((def) => ({
    ...def,
    earnedAt: mergedEarned[def.id],
    progress: progressFor(def.id),
  }));

  return {
    items: [...webItems, ...yassItems],
    newlyDerivedStudioIds: derived,
  };
}
