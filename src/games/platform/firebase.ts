import { getApp, getApps, initializeApp, type FirebaseOptions } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  OAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  getFirestore,
  setDoc,
} from 'firebase/firestore';
import { getFunctions, httpsCallable } from 'firebase/functions';
import { formatElapsed } from './dailyClock.ts';
import type { DailyTierCompletion, DifficultyTier } from './dailyStore.ts';
import type { LeaderboardEntry } from './leaderboard.ts';
import {
  avatarUrlForUid,
  buildNewYassProfileDoc,
  buildProfileUpdatePatch,
  generateRandomHandle,
  validateHandle,
} from './profile.ts';

export interface ThreeTenProfile {
  uid: string;
  email: string;
  name: string;
  photoUrl: string;
  nameIsGenerated: boolean;
  photoIsGenerated: boolean;
  provider: 'apple' | 'google' | 'other';
}

export interface LeaderboardDailyStats {
  totalSolves: number;
  perfectSolves: number;
  avgMoves: number;
  avgElapsedSec: number;
  avgScore: number;
}

export interface PuzzleLeaderboardResponse {
  entries: LeaderboardEntry[];
  live: boolean;
  stats?: LeaderboardDailyStats | null;
  errorHint?: string;
}

export interface SubmitYarpPayload {
  gameId: 'yarp';
  dateKey: string;
  tier: DifficultyTier;
  movesLog: Array<{ puck: number; dir: 0 | 1 | 2 | 3 }>;
  elapsedSec: number;
  undos?: number;
  resets: number;
}

export type YadsActionWire =
  | { t: 'c2c'; from: number; idx: number; to: number }
  | { t: 'c2f'; from: number; slot: number }
  | { t: 'c2d'; from: number }
  | { t: 'f2c'; slot: number; to: number }
  | { t: 'f2d'; slot: number }
  | { t: 'lock'; dragon: 'red' | 'green' | 'white' };

export interface SubmitYadsPayload {
  gameId: 'yads';
  dateKey: string;
  tier: DifficultyTier;
  movesLog: YadsActionWire[];
  elapsedSec: number;
  undos: number;
  resets: number;
}

export interface SubmitYappPayload {
  gameId: 'yapp';
  dateKey: string;
  tier: DifficultyTier;
  movesLog: number[];
  elapsedSec: number;
  undos: number;
  resets: number;
}

export type SubmitPuzzlePayload = SubmitYarpPayload | SubmitYadsPayload | SubmitYappPayload;

export interface SubmitYarpResult {
  ok: boolean;
  alreadyLocked?: boolean;
  score?: number;
  rank?: number;
  error?: string;
}

const PROD_CONFIG: FirebaseOptions = {
  apiKey: 'AIzaSyCMECCylwiyBCnbsYvr7NPQwtFOTaxup20',
  appId: '1:209262180728:web:50f05d0b854a31e072708d',
  messagingSenderId: '209262180728',
  projectId: 'yass-solitaire-prod',
  authDomain: 'auth.yetanother.games',
  storageBucket: 'yass-solitaire-prod.firebasestorage.app',
  measurementId: 'G-DSVKHVZMT8',
};

const NONPROD_CONFIG: FirebaseOptions = {
  apiKey: 'AIzaSyBKgeBTgqqAnW8g7lDu0hn0z0a9Cia6clo',
  appId: '1:738312330924:web:1452740104da3a72c0c909',
  messagingSenderId: '738312330924',
  projectId: 'spidersolitare-a75be',
  authDomain: 'spidersolitare-a75be.firebaseapp.com',
  storageBucket: 'spidersolitare-a75be.appspot.com',
  measurementId: 'G-5VEP9FN03Y',
};

export function resolveFirebaseEnv(): 'prod' | 'nonprod' {
  if (typeof window === 'undefined') return 'prod';
  const params = new URLSearchParams(window.location.search);
  const override = params.get('fb');
  if (override === 'prod' || override === 'nonprod') return override;
  const host = window.location.hostname;
  if (
    host === 'yetanother.games' ||
    host === 'www.yetanother.games' ||
    host === 'www.threetenlabs.com' ||
    host === 'threetenlabs.com'
  ) {
    return 'prod';
  }
  return 'nonprod';
}

export function ensureFirebaseApp() {
  const env = resolveFirebaseEnv();
  const config = env === 'prod' ? PROD_CONFIG : NONPROD_CONFIG;
  return getApps().length > 0 ? getApp() : initializeApp(config);
}

function getFirebaseServices() {
  const env = resolveFirebaseEnv();
  const app = ensureFirebaseApp();
  return {
    env,
    app,
    auth: getAuth(app),
    db: getFirestore(app),
    functions: getFunctions(app, 'us-central1'),
  };
}

function detectProvider(user: User): 'apple' | 'google' | 'other' {
  const ids = user.providerData.map((p) => p.providerId);
  if (ids.includes('apple.com')) return 'apple';
  if (ids.includes('google.com')) return 'google';
  return 'other';
}

function emailFromProvider(user: User): string {
  if (user.email) return user.email;
  for (const info of user.providerData) {
    if (info.email) return info.email;
  }
  return '';
}

/**
 * Loads the player's shared Y.A.S.S. profile from `users/{uid}`.
 *
 * Follows Y.A.S.S.'s exact privacy contract: never reads `user.displayName` or
 * `user.photoURL` from Google or Apple. Brand-new non-Y.A.S.S. players receive
 * a generated fun handle (`nameIsGenerated: true`) and deterministic Gravatar
 * Robohash (`photoIsGenerated: true`), which they can customize in Edit Profile.
 */
async function loadOrCreateYassProfile(user: User): Promise<ThreeTenProfile> {
  const { db } = getFirebaseServices();
  const ref = doc(db, 'users', user.uid);
  const provider = detectProvider(user);
  const providerEmail = emailFromProvider(user);

  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const data = snap.data() as Record<string, unknown>;
      const backfill: Record<string, unknown> = {};

      let existingName = typeof data.name === 'string' ? data.name.trim() : '';
      let nameIsGenerated = Boolean(data.nameIsGenerated);
      if (!existingName) {
        existingName = generateRandomHandle();
        nameIsGenerated = true;
        backfill.name = existingName;
        backfill.nameIsGenerated = true;
      }

      let existingPhoto = typeof data.photoUrl === 'string' ? data.photoUrl.trim() : '';
      let photoIsGenerated = Boolean(data.photoIsGenerated);
      if (!existingPhoto) {
        existingPhoto = await avatarUrlForUid(user.uid);
        photoIsGenerated = true;
        backfill.photoUrl = existingPhoto;
        backfill.photoIsGenerated = true;
      }

      const existingEmail = typeof data.email === 'string' ? data.email : '';
      const resolvedEmail = existingEmail || providerEmail;
      if (!existingEmail && providerEmail) {
        backfill.email = providerEmail;
      }

      if (Object.keys(backfill).length > 0) {
        await setDoc(ref, backfill, { merge: true });
      }

      return {
        uid: user.uid,
        email: resolvedEmail,
        name: existingName,
        photoUrl: existingPhoto,
        nameIsGenerated,
        photoIsGenerated,
        provider,
      };
    }

    // Brand-new player on web: match Y.A.S.S. AuthService.newProfileData exactly
    const generatedName = generateRandomHandle();
    const photoUrl = await avatarUrlForUid(user.uid);
    const newDoc = buildNewYassProfileDoc({
      uid: user.uid,
      email: providerEmail,
      generatedName,
      photoUrl,
    });
    await setDoc(ref, newDoc, { merge: true });
    return {
      uid: user.uid,
      email: newDoc.email,
      name: newDoc.name,
      photoUrl: newDoc.photoUrl,
      nameIsGenerated: true,
      photoIsGenerated: true,
      provider,
    };
  } catch {
    // Graceful offline fallback — still never exposes provider real name/photo
    const fallbackPhoto = await avatarUrlForUid(user.uid).catch(() => '');
    return {
      uid: user.uid,
      email: providerEmail,
      name: generateRandomHandle(),
      photoUrl: fallbackPhoto,
      nameIsGenerated: true,
      photoIsGenerated: true,
      provider,
    };
  }
}

/**
 * Updates the player's shared handle and/or Gravatar avatar on `users/{uid}`,
 * syncing both ways with Y.A.S.S. and all future Three Ten Labs games.
 */
export async function updateYassProfile(
  current: ThreeTenProfile,
  next: { name: string; photoUrl: string }
): Promise<ThreeTenProfile> {
  const checked = validateHandle(next.name);
  if (!checked.ok) {
    throw new Error(checked.error);
  }
  const patch = buildProfileUpdatePatch({
    currentName: current.name,
    currentPhotoUrl: current.photoUrl,
    nextName: checked.value,
    nextPhotoUrl: next.photoUrl,
  });
  if (Object.keys(patch).length > 0) {
    const { db } = getFirebaseServices();
    await setDoc(doc(db, 'users', current.uid), patch, { merge: true });
  }
  return {
    ...current,
    name: checked.value,
    photoUrl: next.photoUrl,
    nameIsGenerated: 'name' in patch ? false : current.nameIsGenerated,
    photoIsGenerated: 'photoUrl' in patch ? false : current.photoIsGenerated,
  };
}

export function subscribeAuthProfile(
  onChange: (profile: ThreeTenProfile | null, ready: boolean) => void
): () => void {
  const { auth } = getFirebaseServices();
  return onAuthStateChanged(auth, async (user) => {
    // Mirror Y.A.S.S. AuthService.isSignedIn: anonymous guests do not unlock Daily
    if (!user || user.isAnonymous) {
      onChange(null, true);
      return;
    }
    const profile = await loadOrCreateYassProfile(user);
    onChange(profile, true);
  });
}

export async function signInWithAppleWeb(): Promise<ThreeTenProfile> {
  const { auth } = getFirebaseServices();
  const provider = new OAuthProvider('apple.com');
  provider.addScope('email');
  provider.addScope('name');
  const cred = await signInWithPopup(auth, provider);
  return loadOrCreateYassProfile(cred.user);
}

export async function signInWithGoogleWeb(): Promise<ThreeTenProfile> {
  const { auth } = getFirebaseServices();
  const provider = new GoogleAuthProvider();
  const cred = await signInWithPopup(auth, provider);
  return loadOrCreateYassProfile(cred.user);
}

export async function signOutWeb(): Promise<void> {
  const { auth } = getFirebaseServices();
  await signOut(auth);
}

/**
 * Fetches cloud-synced Daily completions for this user & date from `users/{uid}/puzzleDaily/{game}_{dateKey}`.
 * Already permitted by Y.A.S.S.'s existing `users/{uid}/{rest=**}` owner rule.
 */
export async function fetchCloudDailyCompletions(
  uid: string,
  gameId: string,
  dateKey: string
): Promise<Partial<Record<DifficultyTier, DailyTierCompletion>>> {
  const { db } = getFirebaseServices();
  try {
    const snap = await getDoc(doc(db, 'users', uid, 'puzzleDaily', `${gameId}_${dateKey}`));
    if (!snap.exists()) return {};
    const data = snap.data() as Record<string, unknown>;
    const out: Partial<Record<DifficultyTier, DailyTierCompletion>> = {};
    for (const tier of ['easy', 'medium', 'hard'] as DifficultyTier[]) {
      const entry = data[tier] as Partial<DailyTierCompletion> | undefined;
      if (entry && typeof entry.score === 'number' && typeof entry.moves === 'number') {
        out[tier] = {
          dateKey,
          tier,
          moves: entry.moves,
          optimal: entry.optimal ?? entry.moves,
          elapsedSec: entry.elapsedSec ?? 0,
          resets: entry.resets ?? 0,
          score: entry.score,
          completedAt: entry.completedAt ?? '',
        };
      }
    }
    return out;
  } catch {
    return {};
  }
}

interface StoredBoardRow {
  uid: string;
  displayName: string;
  avatar?: string;
  score: number;
  moves: number;
  optimal: number;
  elapsedSec: number;
  isCreator?: boolean;
}

/**
 * Reads today's live leaderboard from `puzzleLeaderboards/{gameId}_{dateKey}_{tier}`.
 * Single document read per view (stores top 50 sorted server-side by submitPuzzleScore).
 */
export async function fetchLiveDailyLeaderboard(params: {
  gameId: string;
  dateKey: string;
  tier: DifficultyTier;
  currentUid: string | null;
  forceServer?: boolean;
}): Promise<PuzzleLeaderboardResponse> {
  const { db } = getFirebaseServices();
  try {
    const boardId = `${params.gameId}_${params.dateKey}_${params.tier}`;
    const ref = doc(db, 'puzzleLeaderboards', boardId);
    const snap = params.forceServer
      ? await getDocFromServer(ref).catch(() => getDoc(ref))
      : await getDoc(ref);
    if (!snap.exists()) {
      return { entries: [], live: true, stats: null };
    }
    const data = snap.data() as {
      top?: StoredBoardRow[];
      stats?: {
        totalSolves?: number;
        perfectSolves?: number;
        sumMoves?: number;
        sumElapsedSec?: number;
        sumScore?: number;
      };
    };
    const rows = Array.isArray(data.top) ? data.top : [];
    const entries: LeaderboardEntry[] = rows.map((row, idx) => {
      const over = row.moves - row.optimal;
      const isYapp = params.gameId === 'yapp';
      const detail = isYapp
        ? `${formatElapsed(row.elapsedSec)}${row.moves === 0 ? ' · Flawless' : ` · ${row.moves} ${row.moves === 1 ? 'trim' : 'trims'}`}`
        : `${row.moves} moves · ${formatElapsed(row.elapsedSec)}${over === 0 ? ' · Optimal' : ''}`;
      return {
        rank: idx + 1,
        displayName: row.displayName || 'Player',
        avatar: row.avatar || '',
        score: row.score,
        detail,
        isCurrentUser: Boolean(params.currentUid && row.uid === params.currentUid),
        isCreator: Boolean(row.isCreator),
        perfect: isYapp ? row.moves === 0 : over === 0,
      };
    });
    const rawStats = data.stats;
    let stats: LeaderboardDailyStats | null = null;
    if (rawStats && typeof rawStats.totalSolves === 'number' && rawStats.totalSolves > 0) {
      const n = rawStats.totalSolves;
      stats = {
        totalSolves: n,
        perfectSolves: typeof rawStats.perfectSolves === 'number' ? rawStats.perfectSolves : 0,
        avgMoves: typeof rawStats.sumMoves === 'number' ? rawStats.sumMoves / n : 0,
        avgElapsedSec: typeof rawStats.sumElapsedSec === 'number' ? rawStats.sumElapsedSec / n : 0,
        avgScore: typeof rawStats.sumScore === 'number' ? rawStats.sumScore / n : 0,
      };
    }
    return { entries, live: true, stats };
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return { entries: [], live: false, stats: null, errorHint: msg };
  }
}

/**
 * Calls the isolated `submitPuzzleScore` Cloud Function (`codebase: "puzzles"`),
 * which replays movesLog server-side, verifies the solution, reads `users/{uid}`,
 * and atomically writes the 1-shot official Daily leaderboard entry.
 */
export async function submitDailyPuzzleScore(
  payload: SubmitPuzzlePayload
): Promise<SubmitYarpResult> {
  const { functions } = getFirebaseServices();
  try {
    const fn = httpsCallable<SubmitPuzzlePayload, SubmitYarpResult>(functions, 'submitPuzzleScore');
    const res = await fn(payload);
    return res.data;
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Unable to submit score';
    return { ok: false, error: msg };
  }
}

/* ==========================================================================
 * Daily Hub Readers (4-Game Calendar, Unified Trophies, Combined Standings)
 * ========================================================================== */

const YASS_DOTD_BOARDS = [
  { key: 't1' as const, boardId: 'single_suit_leaderboard_dotd' },
  { key: 't2' as const, boardId: 'two_suit_leaderboard_dotd' },
  { key: 't3' as const, boardId: 'four_suit_leaderboard_dotd' },
];

export interface HubRawBoardEntry {
  uid: string;
  displayName: string;
  avatar: string;
  score: number;
  detail: string;
  isCreator: boolean;
  perfect?: boolean;
}

export interface HubStudioBoardRow {
  uid: string;
  displayName: string;
  avatar: string;
  studioPts: number;
  winsCount: number;
  gamesPlayed: string[];
  isCreator?: boolean;
}

function formatYassTop20Detail(game: unknown): string {
  if (!game || typeof game !== 'object') return 'Deal of the Day';
  const g = game as { seconds?: number; moves?: number };
  const parts: string[] = [];
  if (typeof g.seconds === 'number' && g.seconds > 0) parts.push(formatElapsed(g.seconds));
  if (typeof g.moves === 'number' && g.moves > 0) parts.push(`${g.moves} moves`);
  return parts.length > 0 ? parts.join(' · ') : 'Deal of the Day';
}

/**
 * Fetches today's Combined Standings doc + live per-game Daily leaderboards across all 4 games.
 * Y.A.S.S. DOTD boards require sign-in (per Y.A.S.S. firestore.rules) and gracefully return empty for guests.
 */
export async function fetchHubDailyBoards(params: {
  dateKey: string;
  currentUid: string | null;
}): Promise<{
  studioRows: HubStudioBoardRow[];
  boards: Record<'yass' | 'yarp' | 'yads' | 'yapp', Record<'t1' | 't2' | 't3', HubRawBoardEntry[]>>;
  yassRequiresAuth: boolean;
}> {
  const { db } = getFirebaseServices();
  const boards: Record<
    'yass' | 'yarp' | 'yads' | 'yapp',
    Record<'t1' | 't2' | 't3', HubRawBoardEntry[]>
  > = {
    yass: { t1: [], t2: [], t3: [] },
    yarp: { t1: [], t2: [], t3: [] },
    yads: { t1: [], t2: [], t3: [] },
    yapp: { t1: [], t2: [], t3: [] },
  };

  let studioRows: HubStudioBoardRow[] = [];

  const tasks: Promise<void>[] = [];

  // 1. Pre-aggregated Studio board (1 single read)
  tasks.push(
    getDoc(doc(db, 'puzzleLeaderboards', `studio_${params.dateKey}`))
      .then((snap) => {
        if (!snap.exists()) return;
        const data = snap.data() as { top?: HubStudioBoardRow[] };
        if (Array.isArray(data.top)) studioRows = data.top;
      })
      .catch(() => {})
  );

  // 2. Web puzzle boards (Y.A.R.P., Y.A.D.S., Y.A.P.P. × E/M/H)
  const tierMap: Array<{ tier: DifficultyTier; key: 't1' | 't2' | 't3' }> = [
    { tier: 'easy', key: 't1' },
    { tier: 'medium', key: 't2' },
    { tier: 'hard', key: 't3' },
  ];
  for (const gid of ['yarp', 'yads', 'yapp'] as const) {
    for (const { tier, key } of tierMap) {
      tasks.push(
        getDoc(doc(db, 'puzzleLeaderboards', `${gid}_${params.dateKey}_${tier}`))
          .then((snap) => {
            if (!snap.exists()) return;
            const data = snap.data() as { top?: StoredBoardRow[] };
            const rows = Array.isArray(data.top) ? data.top : [];
            boards[gid][key] = rows.map((row) => {
              const over = row.moves - row.optimal;
              const detail =
                gid === 'yapp'
                  ? `${formatElapsed(row.elapsedSec)}${row.moves === 0 ? ' · Flawless' : ` · ${row.moves} ${row.moves === 1 ? 'trim' : 'trims'}`}`
                  : `${row.moves} moves · ${formatElapsed(row.elapsedSec)}${over <= 0 ? (gid === 'yads' ? ' · Under Par' : ' · Optimal') : ''}`;
              return {
                uid: row.uid,
                displayName: row.displayName || 'Player',
                avatar: row.avatar || '',
                score: row.score,
                detail,
                isCreator: Boolean(row.isCreator),
                perfect: gid === 'yapp' ? row.moves === 0 : over <= 0,
              };
            });
          })
          .catch(() => {})
      );
    }
  }

  // 3. Y.A.S.S. live Deal of the Day leaderboards (requires auth per Y.A.S.S. rules)
  const yassRequiresAuth = !params.currentUid;
  if (params.currentUid) {
    for (const { key, boardId } of YASS_DOTD_BOARDS) {
      tasks.push(
        getDoc(doc(db, 'leaderboards', boardId, 'days', params.dateKey))
          .then((snap) => {
            if (!snap.exists()) return;
            const data = snap.data() as {
              top20?: Record<
                string,
                {
                  userId?: string;
                  displayName?: string;
                  avatar?: string;
                  score?: number;
                  game?: unknown;
                }
              >;
            };
            const top20 = data.top20;
            if (!top20 || typeof top20 !== 'object') return;
            const entries: HubRawBoardEntry[] = Object.entries(top20)
              .sort((a, b) => Number(a[0]) - Number(b[0]))
              .map(([, val]) => ({
                uid: val.userId || '',
                displayName: val.displayName || 'Player',
                avatar: val.avatar || '',
                score: typeof val.score === 'number' ? val.score : 0,
                detail: formatYassTop20Detail(val.game),
                isCreator: false,
                perfect: false,
              }))
              .filter((e) => Boolean(e.uid));
            boards.yass[key] = entries;
          })
          .catch(() => {})
      );
    }
  }

  await Promise.all(tasks);
  return { studioRows, boards, yassRequiresAuth };
}

/**
 * Fetches a signed-in player's cloud calendar, pre-calendar puzzleDaily backfill,
 * Y.A.S.S. dealOfTheDay history, studio achievements, and live Y.A.S.S. achievements.
 */
export async function fetchPlayerCloudHubData(params: {
  uid: string;
  year: string;
}): Promise<{
  calendarDays: Record<
    string,
    Partial<
      Record<
        'yarp' | 'yads' | 'yapp',
        Partial<
          Record<
            DifficultyTier,
            { score: number; moves: number; optimal: number; elapsedSec: number; perfect?: boolean }
          >
        >
      >
    >
  >;
  backfillDocs: Array<{
    gameId: 'yarp' | 'yads' | 'yapp';
    dateKey: string;
    tiers: Partial<Record<DifficultyTier, DailyTierCompletion>>;
  }>;
  yassDotdDocs: Array<{
    date: string;
    completedSuits?: { '1'?: boolean; '2'?: boolean; '4'?: boolean };
  }>;
  cloudEarnedIds: Record<string, string>;
  yassCatalog: Array<{
    id: string;
    name: string;
    description: string;
    achievedDescription?: string;
    category?: string;
    order?: number;
  }>;
  yassProgress: Record<string, { id: string; unlocked: boolean; unlockedAt?: string }>;
}> {
  const { db } = getFirebaseServices();
  let calendarDays: Record<
    string,
    Partial<
      Record<
        'yarp' | 'yads' | 'yapp',
        Partial<
          Record<
            DifficultyTier,
            { score: number; moves: number; optimal: number; elapsedSec: number; perfect?: boolean }
          >
        >
      >
    >
  > = {};
  const backfillDocs: Array<{
    gameId: 'yarp' | 'yads' | 'yapp';
    dateKey: string;
    tiers: Partial<Record<DifficultyTier, DailyTierCompletion>>;
  }> = [];
  const yassDotdDocs: Array<{
    date: string;
    completedSuits?: { '1'?: boolean; '2'?: boolean; '4'?: boolean };
  }> = [];
  let cloudEarnedIds: Record<string, string> = {};
  const yassCatalog: Array<{
    id: string;
    name: string;
    description: string;
    achievedDescription?: string;
    category?: string;
    order?: number;
  }> = [];
  const yassProgress: Record<string, { id: string; unlocked: boolean; unlockedAt?: string }> = {};

  const parseTimestamp = (v: unknown): string | undefined => {
    if (!v) return undefined;
    if (typeof v === 'string') return v;
    if (typeof v === 'object' && 'toDate' in v && typeof (v as { toDate: () => Date }).toDate === 'function') {
      try {
        return (v as { toDate: () => Date }).toDate().toISOString();
      } catch {
        return undefined;
      }
    }
    return undefined;
  };

  await Promise.all([
    // 1. Compact yearly calendar doc (1 read!)
    getDoc(doc(db, 'users', params.uid, 'puzzleCalendar', params.year))
      .then((snap) => {
        if (!snap.exists()) return;
        const data = snap.data() as { days?: typeof calendarDays };
        if (data.days && typeof data.days === 'object') calendarDays = data.days;
      })
      .catch(() => {}),

    // 2. Backfill existing puzzleDaily docs (for solves recorded before puzzleCalendar existed)
    getDocs(collection(db, 'users', params.uid, 'puzzleDaily'))
      .then((snap) => {
        snap.forEach((d) => {
          const data = d.data() as Record<string, unknown>;
          const gameId = data.gameId;
          const dateKey = data.dateKey;
          if (
            (gameId === 'yarp' || gameId === 'yads' || gameId === 'yapp') &&
            typeof dateKey === 'string'
          ) {
            const tiers: Partial<Record<DifficultyTier, DailyTierCompletion>> = {};
            for (const tier of ['easy', 'medium', 'hard'] as DifficultyTier[]) {
              const entry = data[tier] as Partial<DailyTierCompletion> | undefined;
              if (entry && typeof entry.score === 'number' && typeof entry.moves === 'number') {
                tiers[tier] = {
                  dateKey,
                  tier,
                  moves: entry.moves,
                  optimal: entry.optimal ?? entry.moves,
                  elapsedSec: entry.elapsedSec ?? 0,
                  resets: entry.resets ?? 0,
                  score: entry.score,
                  completedAt: entry.completedAt ?? '',
                };
              }
            }
            backfillDocs.push({ gameId, dateKey, tiers });
          }
        });
      })
      .catch(() => {}),

    // 3. Y.A.S.S. cloud Deal of the Day history
    getDocs(collection(db, 'users', params.uid, 'dealOfTheDay'))
      .then((snap) => {
        snap.forEach((d) => {
          const data = d.data() as {
            date?: string;
            completedSuits?: { '1'?: boolean; '2'?: boolean; '4'?: boolean };
          };
          yassDotdDocs.push({
            date: typeof data.date === 'string' ? data.date : d.id,
            completedSuits: data.completedSuits,
          });
        });
      })
      .catch(() => {}),

    // 4. Studio achievements summary doc (1 read!)
    getDoc(doc(db, 'users', params.uid, 'puzzleMeta', 'studio'))
      .then((snap) => {
        if (!snap.exists()) return;
        const data = snap.data() as { earnedIds?: Record<string, string> };
        if (data.earnedIds && typeof data.earnedIds === 'object') {
          cloudEarnedIds = data.earnedIds;
        }
      })
      .catch(() => {}),

    // 5. Y.A.S.S. live achievement catalogue (try achievementCatalogue first, fall back to achievements)
    getDocs(collection(db, 'achievementCatalogue'))
      .then(async (snap) => {
        const useSnap = snap.empty
          ? await getDocs(collection(db, 'achievements')).catch(() => snap)
          : snap;
        useSnap.forEach((d) => {
          const data = d.data() as Record<string, unknown>;
          const name = typeof data.name === 'string' ? data.name.trim() : '';
          if (!name) return;
          yassCatalog.push({
            id: d.id,
            name,
            description: typeof data.description === 'string' ? data.description : '',
            achievedDescription:
              typeof data.achievedDescription === 'string' ? data.achievedDescription : undefined,
            category: typeof data.category === 'string' ? data.category : undefined,
            order: typeof data.order === 'number' ? data.order : undefined,
          });
        });
      })
      .catch(() => {}),

    // 6. Y.A.S.S. player unlocked achievements
    getDocs(collection(db, 'users', params.uid, 'achievements'))
      .then((snap) => {
        snap.forEach((d) => {
          const data = d.data() as { unlocked?: boolean; unlockedAt?: unknown };
          yassProgress[d.id] = {
            id: d.id,
            unlocked: data.unlocked === true,
            unlockedAt: parseTimestamp(data.unlockedAt),
          };
        });
      })
      .catch(() => {}),
  ]);

  return {
    calendarDays,
    backfillDocs,
    yassDotdDocs,
    cloudEarnedIds,
    yassCatalog,
    yassProgress,
  };
}

/**
 * Syncs newly earned web/studio achievements to `users/{uid}/puzzleMeta/studio`
 * so trophies travel seamlessly between iPhone and desktop.
 */
export async function syncStudioAchievementsToCloud(
  uid: string,
  earnedIds: Record<string, string>
): Promise<void> {
  if (Object.keys(earnedIds).length === 0) return;
  const { db } = getFirebaseServices();
  try {
    await setDoc(
      doc(db, 'users', uid, 'puzzleMeta', 'studio'),
      { earnedIds, updatedAt: new Date().toISOString() },
      { merge: true }
    );
  } catch {
    // non-fatal
  }
}
