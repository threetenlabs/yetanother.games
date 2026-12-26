import {
  StudioProfileStore,
  type AchievementDef,
  type StudioState,
} from '../platform/achievements.ts';
import type {
  DailyStats,
  DailyStore,
  DailyTierCompletion,
  DifficultyTier,
  StorageLike,
} from '../platform/dailyStore.ts';
import { randomSeedString } from '../platform/rng.ts';
import {
  BOARD_SIZE,
  calculateYarpScore,
  DIRS,
  generateBoard,
  getDailySeed,
  slidePuck,
} from './engine.ts';
import type { DirIndex, YarpBoard, YarpMove } from './types.ts';

const FREE_SESSION_KEY = 'ttl_yarp_free_session_v1';
const SESSION_HINT_KEY = 'ttl_signed_in_hint_v1';
const DAILY_WIP_PREFIX = 'ttl_yarp_daily_wip_v1_';
const ACTIVE_DAILY_TIER_KEY = 'ttl_yarp_active_daily_tier_v1';

interface SavedYarpProgress {
  seed: string;
  tier?: DifficultyTier;
  moveLog: Array<{ puck: number; dir: DirIndex }>;
  selectedPuck: number;
  undos?: number;
  totalMoves?: number;
  resets: number;
  freeAttempts?: number;
  startedAtMs?: number;
  accumulatedMs?: number;
  runningSinceMs?: number;
}

export interface SignedInUser {
  uid?: string;
  email?: string;
  name: string;
  photoUrl?: string;
  nameIsGenerated?: boolean;
  photoIsGenerated?: boolean;
  provider: 'apple' | 'google' | 'other';
}

interface UndoSnapshot {
  positions: [number, number, number, number];
  moveLog: YarpMove[];
  selectedPuck: number;
}

export interface YarpControllerOptions {
  dateKey: string;
  store: DailyStore;
  studio?: StudioProfileStore;
  localStorage?: StorageLike | null;
  sessionStorage?: StorageLike | null;
  sharedSeed?: string | null;
  sharedTier?: string | null;
  now?: () => number;
  seedFactory?: () => string;
}

export interface SlideOutcome {
  moved: boolean;
  solvedNow: boolean;
  isPerfect: boolean;
  puck: number;
  newlyEarned: AchievementDef[];
}

function parseTier(t: string | null | undefined): DifficultyTier {
  return t === 'medium' || t === 'hard' ? t : 'easy';
}

/**
 * Pure, DOM-free state controller for Y.A.R.P.
 * Owns mode/tier transitions, Free Play session persistence, Daily 1-shot lock,
 * Daily auth gating, undo/reset, and move execution so every invariant is unit-tested.
 */
export class YarpController {
  readonly dateKey: string;
  private readonly store: DailyStore;
  private readonly studio: StudioProfileStore;
  private readonly local: StorageLike | null;
  private readonly session: StorageLike | null;
  private readonly now: () => number;
  private readonly seedFactory: () => string;

  signedInUser: SignedInUser | null = null;
  mode: 'daily' | 'free';
  tier: DifficultyTier;
  board: YarpBoard;
  positions: [number, number, number, number];
  selectedPuck = 0;
  moveLog: YarpMove[] = [];
  totalMoves = 0;
  undoStack: UndoSnapshot[] = [];
  undos = 0;
  resets = 0;
  freeAttempts = 0;
  solved = false;
  paused = false;
  dailyPendingStart = false;
  lockedCompletion: DailyTierCompletion | null = null;
  freeSolvedScore: number | null = null;
  freeSolvedSec = 0;
  startMs: number;
  accumulatedMs = 0;
  elapsedSec = 0;

  constructor(options: YarpControllerOptions) {
    this.dateKey = options.dateKey;
    this.store = options.store;
    this.local =
      'localStorage' in options
        ? (options.localStorage ?? null)
        : typeof localStorage !== 'undefined'
          ? localStorage
          : null;
    this.session =
      'sessionStorage' in options
        ? (options.sessionStorage ?? null)
        : typeof sessionStorage !== 'undefined'
          ? sessionStorage
          : null;
    this.now = options.now ?? (() => Date.now());
    this.studio =
      options.studio ?? new StudioProfileStore({ storage: this.local, now: this.now });
    this.seedFactory = options.seedFactory ?? (() => randomSeedString('YARP'));

    const sharedSeed = options.sharedSeed || null;
    const savedFree = !sharedSeed ? this.loadSavedFreeSession() : null;
    const hasSessionHint = this.readSessionHint();

    this.mode = sharedSeed ? 'free' : hasSessionHint ? 'daily' : 'free';
    this.tier = sharedSeed
      ? parseTier(options.sharedTier)
      : this.mode === 'daily'
        ? this.pickInitialDailyTier()
        : (savedFree?.tier ?? 'easy');

    const initialSeed =
      this.mode === 'daily'
        ? getDailySeed(this.dateKey)
        : (sharedSeed ?? savedFree?.seed ?? this.seedFactory());

    this.board = generateBoard(initialSeed, this.tier);
    this.positions = [...this.board.startPositions];
    this.startMs = this.now();
    this.loadBoard(initialSeed);
  }

  isDailyGated(): boolean {
    return this.mode === 'daily' && !this.signedInUser;
  }

  isBoardBlocked(): boolean {
    return this.isDailyGated() || this.dailyPendingStart || this.paused;
  }

  canShowFreeOptimal(): boolean {
    return this.mode === 'free' && this.freeAttempts >= 3;
  }

  canPause(): boolean {
    if (this.solved || this.isDailyGated() || this.dailyPendingStart || this.paused) return false;
    return this.mode === 'daily' ? this.startMs > 0 : this.moveLog.length > 0;
  }

  hasInProgressAttempt(): boolean {
    if (this.solved || this.isDailyGated() || this.dailyPendingStart) return false;
    if (this.mode === 'daily') {
      return this.startMs > 0 || this.accumulatedMs > 0 || this.moveLog.length > 0;
    }
    return this.moveLog.length > 0;
  }

  pause(): boolean {
    if (!this.canPause()) return false;
    if (this.startMs > 0) {
      this.accumulatedMs += Math.max(0, this.now() - this.startMs);
      this.startMs = 0;
    }
    this.paused = true;
    this.elapsedSec = Math.max(0, Math.floor(this.accumulatedMs / 1000));
    this.persistCurrentProgress();
    return true;
  }

  resume(): boolean {
    if (!this.paused || this.solved || this.isDailyGated() || this.dailyPendingStart) return false;
    this.paused = false;
    this.startMs = this.now();
    this.persistCurrentProgress();
    return true;
  }

  private getActiveElapsedMs(): number {
    if (this.startMs > 0 && !this.paused && !this.solved) {
      return this.accumulatedMs + Math.max(0, this.now() - this.startMs);
    }
    return this.accumulatedMs;
  }

  startDailyAttempt(): boolean {
    if (this.mode !== 'daily' || !this.signedInUser || this.solved || !this.dailyPendingStart) {
      return false;
    }
    const wip = this.store.getOrStartWip(this.dateKey, this.tier);
    this.dailyPendingStart = false;
    this.paused = false;
    this.accumulatedMs = 0;
    this.startMs = wip.startedAtMs;
    this.resets = wip.resets;
    this.elapsedSec = Math.max(0, Math.floor(this.getActiveElapsedMs() / 1000));
    this.saveActiveDailyTier(this.tier);
    this.persistCurrentProgress();
    return true;
  }

  pickInitialDailyTier(): DifficultyTier {
    const day = this.store.getDayCompletions(this.dateKey);
    const savedTier = this.readActiveDailyTier();
    if (savedTier && !day[savedTier]) return savedTier;
    for (const t of ['easy', 'medium', 'hard'] as DifficultyTier[]) {
      if (!day[t] && this.store.getWip(this.dateKey, t)) return t;
    }
    if (!day.easy) return 'easy';
    if (!day.medium) return 'medium';
    return 'hard';
  }

  getDayCompletions(): Record<DifficultyTier, DailyTierCompletion | null> {
    return this.store.getDayCompletions(this.dateKey);
  }

  getStats(): DailyStats {
    return this.store.getStats();
  }

  getStudioState(): StudioState {
    return this.studio.getState();
  }

  private readSessionHint(): boolean {
    if (!this.local) return false;
    try {
      return this.local.getItem(SESSION_HINT_KEY) === '1';
    } catch {
      return false;
    }
  }

  private writeSessionHint(signedIn: boolean): void {
    if (!this.local) return;
    try {
      if (signedIn) this.local.setItem(SESSION_HINT_KEY, '1');
      else this.local.removeItem(SESSION_HINT_KEY);
    } catch {
      // ignore storage quota / private mode
    }
  }

  private readActiveDailyTier(): DifficultyTier | null {
    if (!this.session) return null;
    try {
      const raw = this.session.getItem(ACTIVE_DAILY_TIER_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as { dateKey?: string; tier?: string };
      if (parsed.dateKey === this.dateKey && parsed.tier) {
        return parseTier(parsed.tier);
      }
    } catch {
      // ignore
    }
    return null;
  }

  private saveActiveDailyTier(tier: DifficultyTier): void {
    if (!this.session) return;
    try {
      this.session.setItem(
        ACTIVE_DAILY_TIER_KEY,
        JSON.stringify({ dateKey: this.dateKey, tier })
      );
    } catch {
      // ignore
    }
  }

  private dailyWipKey(tier: DifficultyTier = this.tier): string {
    return `${DAILY_WIP_PREFIX}${this.dateKey}_${tier}`;
  }

  private loadDailyWipProgress(tier: DifficultyTier = this.tier): SavedYarpProgress | null {
    if (!this.local) return null;
    try {
      const raw = this.local.getItem(this.dailyWipKey(tier));
      if (!raw) return null;
      const parsed = JSON.parse(raw) as Partial<SavedYarpProgress>;
      if (parsed.seed && Array.isArray(parsed.moveLog)) {
        return {
          seed: parsed.seed,
          tier,
          moveLog: parsed.moveLog,
          selectedPuck: typeof parsed.selectedPuck === 'number' ? parsed.selectedPuck : 0,
          undos: typeof parsed.undos === 'number' ? parsed.undos : 0,
          totalMoves: typeof parsed.totalMoves === 'number' ? parsed.totalMoves : undefined,
          resets: typeof parsed.resets === 'number' ? parsed.resets : 0,
          accumulatedMs: typeof parsed.accumulatedMs === 'number' ? parsed.accumulatedMs : undefined,
          runningSinceMs:
            typeof parsed.runningSinceMs === 'number' ? parsed.runningSinceMs : undefined,
        };
      }
    } catch {
      // ignore
    }
    return null;
  }

  private clearDailyWipProgress(tier: DifficultyTier = this.tier): void {
    if (!this.local) return;
    try {
      this.local.removeItem(this.dailyWipKey(tier));
    } catch {
      // ignore
    }
  }

  private persistCurrentProgress(): void {
    if (this.mode === 'daily') {
      if (!this.local || this.solved || this.dailyPendingStart || this.isDailyGated()) return;
      try {
        const payload: SavedYarpProgress = {
          seed: this.board.seed,
          tier: this.tier,
          moveLog: this.moveLog.map((m) => ({ puck: m.puck, dir: m.dir })),
          selectedPuck: this.selectedPuck,
          undos: this.undos,
          totalMoves: this.totalMoves,
          resets: this.resets,
          accumulatedMs: this.accumulatedMs,
          runningSinceMs: this.paused ? 0 : this.startMs,
        };
        this.local.setItem(this.dailyWipKey(this.tier), JSON.stringify(payload));
      } catch {
        // ignore
      }
    } else {
      this.saveFreeSession(this.board.seed, this.tier);
    }
  }

  private replaySavedMoves(saved: SavedYarpProgress): void {
    const pos: [number, number, number, number] = [...this.board.startPositions];
    const log: YarpMove[] = [];
    const undo: UndoSnapshot[] = [];
    let sel = 0;

    for (const step of saved.moveLog) {
      if (step.puck < 0 || step.puck > 3 || step.dir < 0 || step.dir > 3) break;
      const from = pos[step.puck];
      const to = slidePuck(this.board.walls, pos, step.puck, step.dir);
      if (to === from) break;
      undo.push({
        positions: [...pos],
        moveLog: log.slice(),
        selectedPuck: sel,
      });
      pos[step.puck] = to;
      sel = step.puck;
      log.push({ puck: step.puck, dir: step.dir, from, to });
    }

    this.positions = pos;
    this.moveLog = log;
    this.undoStack = undo;
    this.undos = saved.undos ?? 0;
    this.totalMoves =
      typeof saved.totalMoves === 'number'
        ? Math.max(log.length, saved.totalMoves)
        : log.length + this.undos;
    this.selectedPuck = saved.selectedPuck >= 0 && saved.selectedPuck <= 3 ? saved.selectedPuck : sel;
  }

  private loadSavedFreeSession(): SavedYarpProgress | null {
    if (!this.session) return null;
    try {
      const raw = this.session.getItem(FREE_SESSION_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as Partial<SavedYarpProgress>;
      if (parsed.seed) {
        return {
          seed: parsed.seed,
          tier: parseTier(parsed.tier),
          moveLog: Array.isArray(parsed.moveLog) ? parsed.moveLog : [],
          selectedPuck: typeof parsed.selectedPuck === 'number' ? parsed.selectedPuck : 0,
          undos: typeof parsed.undos === 'number' ? parsed.undos : 0,
          totalMoves: typeof parsed.totalMoves === 'number' ? parsed.totalMoves : undefined,
          resets: typeof parsed.resets === 'number' ? parsed.resets : 0,
          freeAttempts: typeof parsed.freeAttempts === 'number' ? parsed.freeAttempts : 0,
          startedAtMs: typeof parsed.startedAtMs === 'number' ? parsed.startedAtMs : 0,
          accumulatedMs: typeof parsed.accumulatedMs === 'number' ? parsed.accumulatedMs : undefined,
          runningSinceMs:
            typeof parsed.runningSinceMs === 'number' ? parsed.runningSinceMs : undefined,
        };
      }
    } catch {
      // ignore malformed storage
    }
    return null;
  }

  private saveFreeSession(seed: string, t: DifficultyTier): void {
    if (!this.session) return;
    try {
      const payload: SavedYarpProgress = {
        seed,
        tier: t,
        moveLog: this.moveLog.map((m) => ({ puck: m.puck, dir: m.dir })),
        selectedPuck: this.selectedPuck,
        undos: this.undos,
        totalMoves: this.totalMoves,
        resets: this.resets,
        freeAttempts: this.freeAttempts,
        startedAtMs: this.startMs,
        accumulatedMs: this.accumulatedMs,
        runningSinceMs: this.paused ? 0 : this.startMs,
      };
      this.session.setItem(FREE_SESSION_KEY, JSON.stringify(payload));
    } catch {
      // ignore
    }
  }

  private loadBoard(seedStr: string): void {
    this.board = generateBoard(seedStr, this.tier);
    this.positions = [...this.board.startPositions];
    this.selectedPuck = 0;
    this.moveLog = [];
    this.totalMoves = 0;
    this.undoStack = [];
    this.undos = 0;
    this.freeAttempts = 0;
    this.paused = false;
    this.accumulatedMs = 0;
    this.freeSolvedScore = null;
    this.freeSolvedSec = 0;

    if (this.mode === 'daily') {
      const hasKnownSession = Boolean(this.signedInUser || this.readSessionHint());
      if (!hasKnownSession) {
        this.lockedCompletion = null;
        this.solved = false;
        this.dailyPendingStart = false;
        this.elapsedSec = 0;
        this.resets = 0;
      } else {
        const done = this.store.getCompletion(this.dateKey, this.tier);
        if (done) {
          this.lockedCompletion = done;
          this.solved = true;
          this.dailyPendingStart = false;
          this.elapsedSec = done.elapsedSec;
          this.resets = done.resets;
          if (done.finalPositions && done.finalPositions.length === 4) {
            this.positions = [...done.finalPositions] as [number, number, number, number];
          } else {
            const endPos = [...this.board.startPositions] as [number, number, number, number];
            endPos[0] = this.board.goal;
            this.positions = endPos;
          }
        } else if (this.signedInUser) {
          this.lockedCompletion = null;
          this.solved = false;
          const existingWip = this.store.getWip(this.dateKey, this.tier);
          if (existingWip) {
            this.dailyPendingStart = false;
            this.resets = existingWip.resets;
            const saved = this.loadDailyWipProgress(this.tier);
            if (saved && saved.seed === this.board.seed && typeof saved.accumulatedMs === 'number') {
              this.accumulatedMs = saved.accumulatedMs;
              if (saved.runningSinceMs && saved.runningSinceMs > 0) {
                this.startMs = saved.runningSinceMs;
                this.paused = false;
              } else {
                this.startMs = 0;
                this.paused = true;
              }
            } else {
              this.accumulatedMs = 0;
              this.startMs = existingWip.startedAtMs;
            }
            this.elapsedSec = Math.max(0, Math.floor(this.getActiveElapsedMs() / 1000));
            if (saved && saved.seed === this.board.seed && saved.moveLog.length > 0) {
              this.replaySavedMoves(saved);
            }
          } else {
            // Require explicit click-to-start so the timer never ticks before the player is ready
            this.dailyPendingStart = true;
            this.startMs = this.now();
            this.resets = 0;
            this.elapsedSec = 0;
          }
        } else {
          // Waiting for async Firebase Auth resolution on a returning signed-in player
          this.lockedCompletion = null;
          this.solved = false;
          const existingWip = this.store.getWip(this.dateKey, this.tier);
          this.dailyPendingStart = !existingWip;
          if (existingWip) {
            this.startMs = existingWip.startedAtMs;
            this.resets = existingWip.resets;
            this.elapsedSec = Math.max(0, Math.floor((this.now() - this.startMs) / 1000));
            const saved = this.loadDailyWipProgress(this.tier);
            if (saved && saved.seed === this.board.seed && saved.moveLog.length > 0) {
              this.replaySavedMoves(saved);
            }
          } else {
            this.elapsedSec = 0;
            this.resets = 0;
          }
        }
      }
    } else {
      this.lockedCompletion = null;
      this.solved = false;
      this.dailyPendingStart = false;
      this.resets = 0;
      this.startMs = this.now();
      this.elapsedSec = 0;
      const savedFree = this.loadSavedFreeSession();
      if (savedFree && savedFree.seed === this.board.seed && savedFree.tier === this.tier) {
        this.freeAttempts = savedFree.freeAttempts ?? 0;
        if (savedFree.moveLog.length > 0) {
          this.replaySavedMoves(savedFree);
          this.resets = savedFree.resets;
          if (savedFree.startedAtMs && savedFree.startedAtMs > 0) {
            this.startMs = savedFree.startedAtMs;
            this.elapsedSec = Math.max(0, Math.floor((this.now() - this.startMs) / 1000));
          }
        }
      }
      this.saveFreeSession(this.board.seed, this.tier);
    }
  }

  setSignedInUser(user: SignedInUser | null): void {
    const prevUid = this.signedInUser?.uid ?? this.signedInUser?.name ?? null;
    const nextUid = user?.uid ?? user?.name ?? null;
    this.signedInUser = user;
    this.writeSessionHint(Boolean(user));
    if (prevUid !== nextUid && this.mode === 'daily') {
      this.loadBoard(getDailySeed(this.dateKey));
    }
  }

  hydrateCloudCompletions(
    records: Partial<Record<DifficultyTier, DailyTierCompletion>>
  ): void {
    let changed = false;
    for (const t of ['easy', 'medium', 'hard'] as DifficultyTier[]) {
      const rec = records[t];
      if (rec && !this.store.getCompletion(this.dateKey, t)) {
        this.store.saveCompletion(rec);
        changed = true;
      }
    }
    if (changed && this.mode === 'daily') {
      this.loadBoard(getDailySeed(this.dateKey));
    }
  }

  signInPreview(provider: 'apple' | 'google', name = 'Helf'): void {
    this.setSignedInUser({ uid: `test_${name}`, name, provider });
  }

  signOutPreview(): void {
    this.setSignedInUser(null);
  }

  setMode(nextMode: 'daily' | 'free'): boolean {
    if (nextMode === this.mode) return false;
    if (this.mode === 'daily' && this.hasInProgressAttempt() && !this.paused) {
      this.pause();
    }
    this.mode = nextMode;
    if (nextMode === 'daily') {
      this.tier = this.pickInitialDailyTier();
      this.loadBoard(getDailySeed(this.dateKey));
    } else {
      const existing = this.loadSavedFreeSession();
      if (existing) {
        this.tier = existing.tier ?? this.tier;
        this.loadBoard(existing.seed);
      } else {
        this.loadBoard(this.seedFactory());
      }
    }
    return true;
  }

  setTier(nextTier: DifficultyTier): boolean {
    if (nextTier === this.tier) return false;
    if (this.mode === 'daily' && this.hasInProgressAttempt() && !this.paused) {
      this.pause();
    }
    this.tier = nextTier;
    if (this.mode === 'daily') {
      this.saveActiveDailyTier(nextTier);
    }
    const seedStr = this.mode === 'daily' ? getDailySeed(this.dateKey) : this.seedFactory();
    this.loadBoard(seedStr);
    return true;
  }

  dealNewFreeBoard(explicitSeed?: string): void {
    this.mode = 'free';
    this.loadBoard(explicitSeed ?? this.seedFactory());
  }

  openDailyTier(targetTier?: DifficultyTier): void {
    this.mode = 'daily';
    this.tier = targetTier ?? this.pickInitialDailyTier();
    this.saveActiveDailyTier(this.tier);
    this.loadBoard(getDailySeed(this.dateKey));
  }

  selectPuck(puckIdx: number): boolean {
    if (this.isBoardBlocked() || puckIdx < 0 || puckIdx > 3 || this.selectedPuck === puckIdx) {
      return false;
    }
    this.selectedPuck = puckIdx;
    return true;
  }

  slide(puckIdx: number, dirIdx: DirIndex): SlideOutcome {
    if (this.solved || this.isBoardBlocked()) {
      return { moved: false, solvedNow: false, isPerfect: false, puck: puckIdx, newlyEarned: [] };
    }
    const from = this.positions[puckIdx];
    const to = slidePuck(this.board.walls, this.positions, puckIdx, dirIdx);
    if (to === from) {
      return { moved: false, solvedNow: false, isPerfect: false, puck: puckIdx, newlyEarned: [] };
    }

    this.undoStack.push({
      positions: [...this.positions],
      moveLog: this.moveLog.slice(),
      selectedPuck: this.selectedPuck,
    });

    this.positions[puckIdx] = to;
    this.selectedPuck = puckIdx;
    this.moveLog.push({ puck: puckIdx, dir: dirIdx, from, to });
    this.totalMoves += 1;

    if (this.positions[0] === this.board.goal) {
      this.solved = true;
      const totalMs =
        this.accumulatedMs + (this.startMs > 0 ? Math.max(0, this.now() - this.startMs) : 0);
      this.accumulatedMs = totalMs;
      this.elapsedSec = Math.max(1, Math.floor(totalMs / 1000));
      const sc = calculateYarpScore({
        moves: this.moveLog.length,
        optimal: this.board.optimalMoves.length,
        elapsedSec: this.elapsedSec,
        resets: this.resets,
        undos: this.undos,
        tier: this.tier,
      });

      let newlyEarned: AchievementDef[] = [];
      if (this.mode === 'daily') {
        const alreadyDone = Boolean(this.store.getCompletion(this.dateKey, this.tier));
        const record: DailyTierCompletion = {
          dateKey: this.dateKey,
          tier: this.tier,
          moves: this.moveLog.length,
          optimal: this.board.optimalMoves.length,
          elapsedSec: this.elapsedSec,
          resets: this.resets,
          score: sc.total,
          completedAt: new Date(this.now()).toISOString(),
          finalPositions: [...this.positions] as [number, number, number, number],
          movePucks: this.moveLog.map((m) => m.puck),
        };
        this.store.saveCompletion(record);
        this.clearDailyWipProgress(this.tier);
        this.lockedCompletion = this.store.getCompletion(this.dateKey, this.tier) ?? record;

        if (!alreadyDone) {
          const day = this.store.getDayCompletions(this.dateKey);
          const sweep = Boolean(day.easy && day.medium && day.hard);
          const res = this.studio.recordDailyCompletion({
            gameId: 'yarp',
            dateKey: this.dateKey,
            tier: this.tier,
            moves: record.moves,
            optimal: record.optimal,
            elapsedSec: record.elapsedSec,
            resets: record.resets,
            isTripleSweep: sweep,
          });
          newlyEarned = res.newlyEarned;
        }
      } else {
        this.freeSolvedScore = sc.total;
        this.freeSolvedSec = this.elapsedSec;
      }

      return { moved: true, solvedNow: true, isPerfect: sc.isPerfect, puck: puckIdx, newlyEarned };
    }

    this.persistCurrentProgress();
    return { moved: true, solvedNow: false, isPerfect: false, puck: puckIdx, newlyEarned: [] };
  }

  undo(): boolean {
    if (this.solved || this.isBoardBlocked() || this.undoStack.length === 0) return false;
    const prev = this.undoStack.pop()!;
    this.positions = prev.positions;
    this.moveLog = prev.moveLog;
    this.selectedPuck = prev.selectedPuck;
    this.undos += 1;
    this.totalMoves += 1;
    this.persistCurrentProgress();
    return true;
  }

  /**
   * Resets pucks to the exact same board's starting positions.
   * Never generates a new board and never unlocks a completed Official Daily.
   */
  resetSameBoard(): boolean {
    if (this.isBoardBlocked()) return false;
    if (this.solved && this.mode === 'daily') return false;
    if (!this.solved && this.moveLog.length === 0) return false;

    if (this.mode === 'daily') {
      const wip = this.store.incrementWipReset(this.dateKey, this.tier);
      this.resets = wip.resets;
    } else if (this.solved) {
      // Retrying a solved Free Play board to beat move count on the exact same board
      this.freeAttempts += 1;
      this.solved = false;
      this.freeSolvedScore = null;
      this.freeSolvedSec = 0;
      this.startMs = this.now();
      this.accumulatedMs = 0;
      this.elapsedSec = 0;
      this.resets = 0;
      this.undos = 0;
      this.totalMoves = 0;
    } else {
      this.resets += 1;
      this.freeAttempts += 1;
    }

    this.positions = [...this.board.startPositions];
    this.selectedPuck = 0;
    this.moveLog = [];
    this.undoStack = [];
    this.persistCurrentProgress();
    return true;
  }

  tickElapsed(): number {
    if (!this.solved && !this.isBoardBlocked()) {
      this.elapsedSec = Math.max(0, Math.floor(this.getActiveElapsedMs() / 1000));
    }
    return this.elapsedSec;
  }

  getDestinations(): { destMap: Map<number, DirIndex>; trailSet: Set<number> } {
    const destMap = new Map<number, DirIndex>();
    const trailSet = new Set<number>();
    if (this.solved || this.isBoardBlocked()) return { destMap, trailSet };

    for (const dir of DIRS) {
      const to = slidePuck(this.board.walls, this.positions, this.selectedPuck, dir.index);
      if (to === this.positions[this.selectedPuck]) continue;
      destMap.set(to, dir.index);
      let r = Math.floor(this.positions[this.selectedPuck] / BOARD_SIZE);
      let c = this.positions[this.selectedPuck] % BOARD_SIZE;
      const tr = Math.floor(to / BOARD_SIZE);
      const tc = to % BOARD_SIZE;
      while (r !== tr || c !== tc) {
        r += dir.dr;
        c += dir.dc;
        const idx = r * BOARD_SIZE + c;
        if (idx !== to) trailSet.add(idx);
      }
    }
    return { destMap, trailSet };
  }
}
