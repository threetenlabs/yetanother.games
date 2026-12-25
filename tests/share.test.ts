import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { StudioProfileStore } from '../src/games/platform/achievements.ts';
import { DailyStore, type StorageLike } from '../src/games/platform/dailyStore.ts';
import {
  buildShareText,
  buildStudioDailyCardText,
  buildYadsGlyphStrip,
  buildYappGlyphStrip,
  buildYarpGlyphStrip,
  collectStudioDailySummary,
  renderShareModal,
  type YadsShareInput,
  type YarpShareInput,
} from '../src/games/platform/share.ts';
import { YappController } from '../src/games/yapp/controller.ts';
import { YarpController } from '../src/games/yarp/controller.ts';

function createMemStorage(): StorageLike {
  const map = new Map<string, string>();
  return {
    getItem: (k) => map.get(k) ?? null,
    setItem: (k, v) => {
      map.set(k, v);
    },
    removeItem: (k) => {
      map.delete(k);
    },
  };
}

describe('Spoiler-Free Share Mechanism (Y.A.R.P., Y.A.D.S., Y.A.P.P.)', () => {
  it('formats crisp 4-line Y.A.R.P. share text without spoiling coordinates or directions', () => {
    assert.equal(buildYarpGlyphStrip([1, 2, 0, 1, 0]), '🔵🟢🔴🔵🔴⭐');
    const longRun = Array(20).fill(0);
    const glyph = buildYarpGlyphStrip(longRun);
    assert.ok(glyph.endsWith('…⭐'));
    assert.equal([...glyph].filter((c) => c === '🔴').length, 16);

    const dailyInput: YarpShareInput = {
      gameId: 'yarp',
      mode: 'daily',
      puzzleNumber: 25,
      dateKey: '2026-12-25',
      tier: 'hard',
      seed: 'daily-2026-12-25',
      moves: 6,
      optimal: 6,
      elapsedSec: 18,
      resets: 0,
      score: 18420,
      movePucks: [1, 2, 0, 1, 0, 0],
    };
    const text = buildShareText(dailyInput);
    assert.equal(
      text,
      [
        'Y.A.R.P. #25 · Hard',
        '🔵🟢🔴🔵🔴🔴⭐',
        '6/6 ★ · 0:18 · 18,420 pts',
        'yetanother.games/yarp',
      ].join('\n')
    );
  });

  it('builds Free Play challenge links for all three games', () => {
    const yarpFree = buildShareText({
      gameId: 'yarp',
      mode: 'free',
      puzzleNumber: 25,
      dateKey: '2026-12-25',
      tier: 'medium',
      seed: 'YARP-99',
      moves: 7,
      optimal: 6,
      elapsedSec: 33,
      resets: 0,
      score: 14200,
      movePucks: [1, 0],
    });
    assert.match(yarpFree, /https:\/\/yetanother\.games\/yarp\/\?seed=YARP-99&tier=medium/);

    const yadsFree = buildShareText({
      gameId: 'yads',
      mode: 'free',
      puzzleNumber: 25,
      dateKey: '2026-12-25',
      tier: 'hard',
      seed: 'DEAL-7',
      moves: 31,
      parMoves: 33,
      elapsedSec: 74,
      resets: 0,
      score: 16500,
      dragonOrder: ['white', 'green', 'red'],
    });
    assert.match(yadsFree, /🐉 ⚪🟢🔴/);
    assert.match(yadsFree, /https:\/\/yetanother\.games\/yads\/\?seed=DEAL-7&tier=hard/);

    const yappFree = buildShareText({
      gameId: 'yapp',
      mode: 'free',
      puzzleNumber: 25,
      dateKey: '2026-12-25',
      tier: 'easy',
      seed: 441122,
      gridLabel: '5×5',
      waypoints: 6,
      backtracks: 2,
      resets: 0,
      elapsedSec: 21,
      score: 12100,
      legTrims: [0, 1, 0, 2, 0],
    });
    assert.match(yappFree, /🟨🟧🟨🟥🟨⚡/);
    assert.match(yappFree, /https:\/\/yetanother\.games\/yapp\/\?seed=441122&tier=easy/);
  });

  it('formats Y.A.D.S. dragon lock order and falls back gracefully for legacy completions', () => {
    assert.equal(buildYadsGlyphStrip('hard', ['green', 'white', 'red']), '🐉 🟢⚪🔴');
    assert.equal(buildYadsGlyphStrip('medium', undefined), '🐉 🔴🟢');
    assert.equal(buildYadsGlyphStrip('easy', []), '🐉 🔴');
  });

  it('formats Y.A.P.P. waypoint leg trace strip for flawless and trimmed runs', () => {
    assert.equal(buildYappGlyphStrip(6, [0, 0, 0, 0, 0], 0), '🟨🟨🟨🟨🟨⚡');
    assert.equal(buildYappGlyphStrip(6, [0, 1, 0, 3, 0], 4), '🟨🟧🟨🟥🟨⚡');
    assert.equal(buildYappGlyphStrip(6, undefined, 0), '🟨🟨🟨🟨🟨⚡');
    assert.equal(buildYappGlyphStrip(6, undefined, 2), '🟨🟨🟨🟧🟧⚡');
  });

  it('aggregates compact cross-game Today’s Card summary across Y.A.R.P., Y.A.D.S., and Y.A.P.P.', () => {
    const storage = createMemStorage();
    const dateKey = '2026-12-25';

    const yarpStore = new DailyStore('yarp', { storage });
    yarpStore.saveCompletion({
      dateKey,
      tier: 'easy',
      moves: 5,
      optimal: 5,
      elapsedSec: 14,
      resets: 0,
      score: 11200,
      completedAt: '2026-12-25T10:00:00Z',
    });
    yarpStore.saveCompletion({
      dateKey,
      tier: 'medium',
      moves: 8,
      optimal: 7,
      elapsedSec: 28,
      resets: 0,
      score: 14800,
      completedAt: '2026-12-25T10:05:00Z',
    });

    const yappStore = new DailyStore('yapp', { storage });
    yappStore.saveCompletion({
      dateKey,
      tier: 'easy',
      moves: 0,
      optimal: 0,
      elapsedSec: 19,
      resets: 0,
      score: 14500,
      completedAt: '2026-12-25T10:10:00Z',
    });

    const studio = new StudioProfileStore({ storage });
    studio.recordDailyCompletion({
      gameId: 'yarp',
      dateKey: '2026-12-23',
      tier: 'easy',
      moves: 5,
      optimal: 5,
      elapsedSec: 20,
      resets: 0,
      isTripleSweep: false,
    });
    studio.recordDailyCompletion({
      gameId: 'yarp',
      dateKey: '2026-12-24',
      tier: 'easy',
      moves: 5,
      optimal: 5,
      elapsedSec: 20,
      resets: 0,
      isTripleSweep: false,
    });
    studio.recordDailyCompletion({
      gameId: 'yapp',
      dateKey,
      tier: 'easy',
      moves: 0,
      optimal: 0,
      elapsedSec: 19,
      resets: 0,
      isTripleSweep: false,
    });

    const summary = collectStudioDailySummary(dateKey, 25, storage);
    assert.equal(summary.totalTiersCompleted, 3);
    assert.equal(summary.totalScore, 40500);
    assert.equal(summary.streak, 3);

    assert.equal(
      buildStudioDailyCardText(summary),
      [
        'Yet Another Games #25 🔥3',
        'Y.A.R.P.  🟦🟩⬜',
        'Y.A.D.S.  ⬜⬜⬜',
        'Y.A.P.P.  🟨⬜⬜',
        '40,500 pts · yetanother.games',
      ].join('\n')
    );
  });

  it('persists Y.A.R.P. movePucks and Y.A.P.P. legTrims into DailyTierCompletion on solve', () => {
    const storage = createMemStorage();
    const dateKey = '2026-12-25';

    const yarpStore = new DailyStore('yarp', { storage });
    const yarp = new YarpController({
      dateKey,
      store: yarpStore,
      localStorage: storage,
      sessionStorage: createMemStorage(),
    });
    yarp.setSignedInUser({ uid: 'u1', name: 'Helf', provider: 'google' });
    yarp.openDailyTier('easy');
    yarp.startDailyAttempt();
    for (const mv of yarp.board.optimalMoves) {
      yarp.slide(mv.puck, mv.dir);
    }
    assert.equal(yarp.solved, true);
    const savedYarp = yarpStore.getCompletion(dateKey, 'easy');
    assert.deepEqual(
      savedYarp?.movePucks,
      yarp.board.optimalMoves.map((m) => m.puck)
    );

    const yapp = new YappController({
      dateKey,
      initialMode: 'daily',
      initialTier: 'easy',
      storage,
      session: createMemStorage(),
    });
    yapp.setSignedInUser({
      uid: 'u1',
      email: 'a@b.com',
      name: 'Helf',
      photoUrl: '',
      nameIsGenerated: false,
      photoIsGenerated: true,
      provider: 'google',
    });
    yapp.startDailyAttempt();
    const sol = yapp.board.solution;
    yapp.stepTo(sol[1]);
    yapp.stepTo(sol[0]);
    for (let i = 1; i < sol.length; i++) {
      yapp.stepTo(sol[i]);
    }
    assert.equal(yapp.solved, true);
    const savedYapp = yapp.dailyStore.getCompletion(dateKey, 'easy');
    assert.equal(savedYapp?.legTrims?.[0], 1);
    assert.equal(savedYapp?.legTrims?.length, yapp.board.waypoints.length - 1);
  });

  it('renders compact Share Modal with Today’s Card tab only when 2+ Daily tiers are completed', () => {
    const storage = createMemStorage();
    const yadsInput: YadsShareInput = {
      gameId: 'yads',
      mode: 'daily',
      puzzleNumber: 25,
      dateKey: '2026-12-25',
      tier: 'easy',
      seed: 'daily-2026-12-25',
      moves: 22,
      parMoves: 26,
      elapsedSec: 45,
      resets: 0,
      score: 11000,
      dragonOrder: ['red'],
    };

    const oneStore = new DailyStore('yads', { storage });
    oneStore.saveCompletion({
      dateKey: '2026-12-25',
      tier: 'easy',
      moves: 22,
      optimal: 26,
      elapsedSec: 45,
      resets: 0,
      score: 11000,
      completedAt: '2026-12-25T10:00:00Z',
    });
    const summaryOne = collectStudioDailySummary('2026-12-25', 25, storage);
    const htmlOne = renderShareModal({
      open: true,
      scope: 'puzzle',
      input: yadsInput,
      summary: summaryOne,
      copied: false,
      savedImage: false,
    });
    assert.ok(htmlOne.includes('ttlShareTextPreview'));
    assert.ok(!htmlOne.includes('ttlShareCanvas'));
    assert.ok(!htmlOne.includes('data-share-scope="today"'));

    oneStore.saveCompletion({
      dateKey: '2026-12-25',
      tier: 'medium',
      moves: 34,
      optimal: 36,
      elapsedSec: 88,
      resets: 0,
      score: 14200,
      completedAt: '2026-12-25T10:15:00Z',
    });
    const summaryTwo = collectStudioDailySummary('2026-12-25', 25, storage);
    const htmlTwo = renderShareModal({
      open: true,
      scope: 'today',
      input: yadsInput,
      summary: summaryTwo,
      copied: false,
      savedImage: false,
    });
    assert.ok(htmlTwo.includes('data-share-scope="today"'));
    assert.ok(htmlTwo.includes('Today’s Card'));
  });
});
