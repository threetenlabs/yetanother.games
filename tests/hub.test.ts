import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildCombinedStandings,
  buildUnifiedTrophies,
  computeHubStats,
  computeStudioPoints,
  mergeHubCalendar,
} from '../src/games/hub/hubCore.ts';
import { DailyStore, type StorageLike } from '../src/games/platform/dailyStore.ts';

function createMemStorage(): StorageLike {
  const m = new Map<string, string>();
  return {
    getItem: (k) => m.get(k) ?? null,
    setItem: (k, v) => {
      m.set(k, v);
    },
    removeItem: (k) => {
      m.delete(k);
    },
  };
}

describe('Daily Hub Core (4-Game Calendar, Shared Streaks, Combined Standings & Trophies)', () => {
  it('normalizes scores across all 4 games into equal 100..1,000 Studio Points per puzzle', () => {
    assert.equal(computeStudioPoints('yarp', 't1', 12000), 1000);
    assert.equal(computeStudioPoints('yarp', 't3', 24000), 1000);
    assert.equal(computeStudioPoints('yarp', 't1', 6000), 500);
    assert.equal(computeStudioPoints('yads', 't1', 15500), 1000);
    assert.equal(computeStudioPoints('yapp', 't2', 16500), 1000);
    assert.equal(computeStudioPoints('yass', 't1', 5000), 1000);
    assert.equal(computeStudioPoints('yass', 't2', 2500), 500);
    assert.equal(computeStudioPoints('yass', 't3', 100), 100);
    assert.equal(computeStudioPoints('yarp', 't1', 99999), 1000);
  });

  it('merges cloud calendar, puzzleDaily backfill, local DailyStore, and Y.A.S.S. dealOfTheDay', () => {
    const storage = createMemStorage();
    const yarpLocal = new DailyStore('yarp', { storage });
    yarpLocal.saveCompletion({
      dateKey: '2026-12-25',
      tier: 'easy',
      moves: 5,
      optimal: 5,
      elapsedSec: 15,
      resets: 0,
      score: 11500,
      completedAt: '2026-12-25T10:00:00Z',
    });

    const cal = mergeHubCalendar({
      todayKey: '2026-12-25',
      localStorage: storage,
      cloudCalendarDays: {
        '2026-12-25': {
          yads: {
            medium: { score: 16200, moves: 30, optimal: 32, elapsedSec: 70, perfect: true },
          },
        },
      },
      backfillDocs: [
        {
          gameId: 'yapp',
          dateKey: '2026-12-24',
          tiers: {
            hard: {
              dateKey: '2026-12-24',
              tier: 'hard',
              moves: 0,
              optimal: 0,
              elapsedSec: 45,
              resets: 0,
              score: 22400,
              completedAt: '2026-12-24T12:00:00Z',
            },
          },
        },
      ],
      yassDotdDocs: [
        { date: '2026-12-23', completedSuits: { '1': true, '2': true } },
        { date: '2026-12-25', completedSuits: { '1': true } },
      ],
      yassTodayScores: {
        t1: { score: 4120, detail: '2:18 · 94 moves' },
      },
    });

    assert.equal(cal['2026-12-25']?.yarp?.t1?.perfect, true);
    assert.equal(cal['2026-12-25']?.yads?.t2?.detail, 'Under Par');
    assert.equal(cal['2026-12-25']?.yass?.t1?.score, 4120);
    assert.equal(cal['2026-12-24']?.yapp?.t3?.detail, 'Flawless');
    assert.equal(cal['2026-12-23']?.yass?.t1?.done, true);
    assert.equal(cal['2026-12-23']?.yass?.t2?.done, true);
    assert.equal(cal['2026-12-23']?.yass?.t3, null);
  });

  it('computes shared 4-game streak with yesterday grace and quad-day detection', () => {
    const cal = mergeHubCalendar({
      localStorage: null,
      yassDotdDocs: [
        { date: '2026-12-22', completedSuits: { '1': true } },
        { date: '2026-12-23', completedSuits: { '2': true } },
        { date: '2026-12-24', completedSuits: { '4': true } },
      ],
      cloudCalendarDays: {
        '2026-12-22': {
          yarp: { easy: { score: 11000, moves: 5, optimal: 5, elapsedSec: 20 } },
          yads: { easy: { score: 12000, moves: 22, optimal: 25, elapsedSec: 50 } },
          yapp: { easy: { score: 10000, moves: 0, optimal: 0, elapsedSec: 18 } },
        },
      },
    });

    // Even before solving today (Dec 25), streak through Dec 24 stays active at 3!
    const stats = computeHubStats(cal, '2026-12-25');
    assert.equal(stats.currentStreak, 3);
    assert.equal(stats.bestStreak, 3);
    assert.equal(stats.totalWins, 6);
    assert.equal(stats.hasQuadDay, true);
    assert.equal(stats.maxGamesInOneDay, 4);
  });

  it('combines live 4-game boards by directly summing actual earned scores', () => {
    const rows = buildCombinedStandings({
      currentUid: 'u_helf',
      perGameBoards: [
        {
          gameId: 'yarp',
          tierKey: 't1',
          entries: [
            { uid: 'u_helf', displayName: 'Helf', avatar: '', score: 12000, detail: '', isCreator: true },
            { uid: 'u_clara', displayName: 'Clara', avatar: '', score: 11400, detail: '', isCreator: false },
          ],
        },
        {
          gameId: 'yass',
          tierKey: 't1',
          entries: [
            { uid: 'u_clara', displayName: 'Clara', avatar: '', score: 4500, detail: '', isCreator: false },
          ],
        },
      ],
    });

    assert.equal(rows.length, 2);
    assert.equal(rows[0].uid, 'u_clara');
    assert.equal(rows[0].studioPts, 11400 + 4500);
    assert.equal(rows[0].winsCount, 2);
    assert.deepEqual(rows[0].gamesPlayed, ['yass', 'yarp']);

    assert.equal(rows[1].uid, 'u_helf');
    assert.equal(rows[1].isCurrentUser, true);
    assert.equal(rows[1].studioPts, 12000);
  });

  it('derives unified 4-game trophies and merges live Y.A.S.S. achievements', () => {
    const stats = {
      currentStreak: 7,
      bestStreak: 7,
      totalWins: 12,
      activeDays: 9,
      hasQuadDay: true,
      maxGamesInOneDay: 4,
    };

    const { items, newlyDerivedStudioIds } = buildUnifiedTrophies({
      earnedWebIds: { yarp_first_bank: '2026-12-01T00:00:00Z' },
      stats,
      todayKey: '2026-12-25',
      yassCatalog: [
        {
          id: 'first_win',
          name: 'First Web',
          description: 'Win a Y.A.S.S. game.',
          achievedDescription: 'Eight runs neatly stacked.',
          category: 'milestone',
          order: 1,
        },
      ],
      yassProgress: {
        first_win: { id: 'first_win', unlocked: true, unlockedAt: '2026-12-10T00:00:00Z' },
      },
    });

    assert.ok(newlyDerivedStudioIds.studio_quad_sweep);
    assert.ok(newlyDerivedStudioIds.studio_streak_7);
    assert.ok(newlyDerivedStudioIds.studio_10_dailies);

    const yassBadge = items.find((i) => i.id === 'yass_first_win');
    assert.equal(yassBadge?.scope, 'yass');
    assert.ok(yassBadge?.earnedAt);

    const fortnight = items.find((i) => i.id === 'studio_streak_14');
    assert.equal(fortnight?.earnedAt, undefined);
    assert.equal(fortnight?.progress?.label, '7/14 days');
  });
});
