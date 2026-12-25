import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { DailyStore } from '../src/games/platform/dailyStore.ts';
import { formatLeaderboardBadge, renderHowToPlayLabel } from '../src/games/platform/gameChrome.ts';
import { YadsController } from '../src/games/yads/controller.ts';
import { listAvailableMoves } from '../src/games/yads/engine.ts';
import type { YadsGameState } from '../src/games/yads/types.ts';
import { YappController } from '../src/games/yapp/controller.ts';
import { YarpController } from '../src/games/yarp/controller.ts';
import { calculateYarpScore } from '../src/games/yarp/engine.ts';

function memoryStorage() {
  const map = new Map<string, string>();
  return {
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => {
      map.set(k, v);
    },
    removeItem: (k: string) => {
      map.delete(k);
    },
  };
}

describe('Playtest Polish & UX Regression Suite', () => {
  it('hides prod env on leaderboard badge while preserving nonprod', () => {
    assert.equal(formatLeaderboardBadge(true, 'prod'), 'Global');
    assert.equal(formatLeaderboardBadge(true, 'nonprod'), 'Global · nonprod');
    assert.equal(formatLeaderboardBadge(false, 'prod'), 'Offline');
  });

  it('renders SVG guide label without literal ? prefix', () => {
    const html = renderHowToPlayLabel();
    assert.equal(html.includes('<svg'), true);
    assert.equal(html.includes('?'), false);
    assert.equal(html.includes('How to Play'), true);
  });

  it('Y.A.D.S. hints skip lateral shuffles (7 already on 8 -> another 8) and keep productive moves', () => {
    const state: YadsGameState = {
      tier: 'easy',
      columns: [
        // Col 0: Red 8 with Blue 7 already properly stacked underneath
        [
          { id: 1, kind: 'num', suit: 'crimson', rank: 8 },
          { id: 2, kind: 'num', suit: 'jade', rank: 7 },
        ],
        // Col 1: Crimson 8 exposed — moving Blue 7 from Red 8 onto Crimson 8 makes ZERO progress!
        [{ id: 3, kind: 'num', suit: 'crimson', rank: 8 }],
        // Col 2: Blocked Dragon underneath Red 6 — moving Red 6 onto Blue 7 uncovers the Dragon (productive!)
        [
          { id: 4, kind: 'dragon', dragon: 'red' },
          { id: 5, kind: 'num', suit: 'crimson', rank: 6 },
        ],
        [],
        [],
        [],
      ],
      free: [null, null, null],
      foundations: { crimson: 0, jade: 0, ink: 0 },
      flowerCollected: true,
      lockedDragons: { red: false, green: true, white: true },
    };

    const hints = listAvailableMoves(state);
    // Must NOT suggest lateral shuffle of Blue 7 (col 0, idx 1) onto Col 1's Crimson 8
    const lateral = hints.find(
      (a) => a.t === 'c2c' && a.from === 0 && a.idx === 1 && a.to === 1
    );
    assert.equal(lateral, undefined);

    // MUST suggest moving Red 6 (col 2, idx 1) onto Blue 7 (col 0) since it uncovers the Dragon
    const productive = hints.find(
      (a) => a.t === 'c2c' && a.from === 2 && a.idx === 1 && a.to === 0
    );
    assert.ok(productive);
  });

  it('pauses and resumes active timer accurately across Y.A.D.S., Y.A.R.P., and Y.A.P.P.', () => {
    let clock = 1_000_000;
    const now = () => clock;

    // 1. Y.A.D.S.
    const yadsStore = new DailyStore('yads', { storage: memoryStorage(), now });
    const yads = new YadsController({
      dateKey: '2026-12-25',
      store: yadsStore,
      localStorage: memoryStorage(),
      sessionStorage: memoryStorage(),
      now,
    });
    yads.signInPreview('apple', 'Helf');
    yads.openDailyTier('easy');
    yads.startDailyAttempt();
    clock += 10_000;
    assert.equal(yads.tickElapsed(), 10);
    assert.equal(yads.pause(), true);
    assert.equal(yads.isBoardBlocked(), true);
    // Advance 60 seconds while paused — elapsed time MUST NOT move!
    clock += 60_000;
    assert.equal(yads.tickElapsed(), 10);
    assert.equal(yads.resume(), true);
    clock += 5_000;
    assert.equal(yads.tickElapsed(), 15);

    // 2. Y.A.R.P.
    const yarpStore = new DailyStore('yarp', { storage: memoryStorage(), now });
    const yarp = new YarpController({
      dateKey: '2026-12-25',
      store: yarpStore,
      localStorage: memoryStorage(),
      sessionStorage: memoryStorage(),
      now,
    });
    yarp.signInPreview('apple', 'Helf');
    yarp.openDailyTier('easy');
    yarp.startDailyAttempt();
    clock += 12_000;
    assert.equal(yarp.tickElapsed(), 12);
    assert.equal(yarp.pause(), true);
    clock += 45_000;
    assert.equal(yarp.tickElapsed(), 12);
    assert.equal(yarp.resume(), true);
    clock += 8_000;
    assert.equal(yarp.tickElapsed(), 20);

    // 3. Y.A.P.P.
    const yapp = new YappController({
      dateKey: '2026-12-25',
      storage: memoryStorage(),
      session: memoryStorage(),
      now,
    });
    yapp.setSignedInUser({ uid: 'u1', name: 'Helf', provider: 'apple' });
    yapp.openDailyTier('easy');
    yapp.startDailyAttempt();
    clock += 7_000;
    assert.equal(yapp.tickElapsed(), 7);
    assert.equal(yapp.pause(), true);
    clock += 30_000;
    assert.equal(yapp.tickElapsed(), 7);
    assert.equal(yapp.resume(), true);
    clock += 3_000;
    assert.equal(yapp.tickElapsed(), 10);
  });

  it('tracks totalMoves (counting undos) separately from solution depth in Y.A.D.S. and Y.A.R.P.', () => {
    const now = () => 1_700_000_000_000;

    // Y.A.D.S.: move -> 1, undo -> 2 (depth back to 0)
    const yads = new YadsController({
      dateKey: '2026-12-25',
      store: new DailyStore('yads', { storage: memoryStorage(), now }),
      localStorage: memoryStorage(),
      sessionStorage: memoryStorage(),
      now,
    });
    const out = yads.performAction({ t: 'c2f', from: 0, slot: 0 });
    assert.equal(out.moved, true);
    assert.equal(yads.totalMoves, 1);
    assert.equal(yads.moveLog.length, 1);
    assert.equal(yads.undo(), true);
    assert.equal(yads.totalMoves, 2);
    assert.equal(yads.undos, 1);
    assert.equal(yads.moveLog.length, 0);

    // Y.A.R.P.: undo adds penalty to score while preserving Optimal check
    const clean = calculateYarpScore({
      moves: 6,
      optimal: 6,
      elapsedSec: 20,
      resets: 0,
      undos: 0,
      tier: 'easy',
    });
    const experimented = calculateYarpScore({
      moves: 6,
      optimal: 6,
      elapsedSec: 20,
      resets: 0,
      undos: 3,
      tier: 'easy',
    });
    assert.equal(clean.isPerfect, true);
    assert.equal(experimented.isPerfect, true);
    assert.ok(clean.total > experimented.total);
  });

  it('detects in-progress attempts and pauses Daily timer cleanly when switching tiers or modes across all 3 games', () => {
    let clock = 2_000_000;
    const now = () => clock;

    // Y.A.D.S.: Daily Easy -> start -> 15s -> switch to Medium -> 60s later switch back -> Easy stayed paused at 15s!
    const yadsLocal = memoryStorage();
    const yads = new YadsController({
      dateKey: '2026-12-25',
      store: new DailyStore('yads', { storage: yadsLocal, now }),
      localStorage: yadsLocal,
      sessionStorage: memoryStorage(),
      now,
    });
    yads.signInPreview('apple', 'Helf');
    yads.openDailyTier('easy');
    assert.equal(yads.hasInProgressAttempt(), false); // still on Click-to-Start overlay
    yads.startDailyAttempt();
    assert.equal(yads.hasInProgressAttempt(), true);
    clock += 15_000;
    assert.equal(yads.tickElapsed(), 15);
    yads.setTier('medium');
    clock += 60_000;
    yads.setTier('easy');
    assert.equal(yads.paused, true);
    assert.equal(yads.tickElapsed(), 15);

    // Y.A.R.P.: same protection
    const yarpLocal = memoryStorage();
    const yarp = new YarpController({
      dateKey: '2026-12-25',
      store: new DailyStore('yarp', { storage: yarpLocal, now }),
      localStorage: yarpLocal,
      sessionStorage: memoryStorage(),
      now,
    });
    yarp.signInPreview('apple', 'Helf');
    yarp.openDailyTier('easy');
    assert.equal(yarp.hasInProgressAttempt(), false);
    yarp.startDailyAttempt();
    assert.equal(yarp.hasInProgressAttempt(), true);
    clock += 12_000;
    yarp.setMode('free');
    clock += 45_000;
    yarp.setMode('daily');
    assert.equal(yarp.paused, true);
    assert.equal(yarp.tickElapsed(), 12);

    // Y.A.P.P.: same protection
    const yappLocal = memoryStorage();
    const yapp = new YappController({
      dateKey: '2026-12-25',
      storage: yappLocal,
      session: memoryStorage(),
      now,
    });
    yapp.setSignedInUser({ uid: 'u1', name: 'Helf', provider: 'apple' });
    yapp.openDailyTier('easy');
    assert.equal(yapp.hasInProgressAttempt(), false);
    yapp.startDailyAttempt();
    assert.equal(yapp.hasInProgressAttempt(), true);
    clock += 9_000;
    yapp.setTier('hard');
    clock += 50_000;
    yapp.setTier('easy');
    assert.equal(yapp.paused, true);
    assert.equal(yapp.tickElapsed(), 9);
  });
});
