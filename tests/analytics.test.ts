import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { sanitizeEventParams, trackGameEvent } from '../src/games/platform/analytics.ts';

describe('Yet Another Games Analytics Sanitizer & Safety', () => {
  it('normalizes booleans to strings, strips null/undefined/NaN, and truncates long values for GA4', () => {
    const cleaned = sanitizeEventParams({
      game_id: 'yads',
      mode: 'daily',
      tier: 'hard',
      moves: 36,
      is_optimal: true,
      is_deal_of_the_day: false,
      ignored_null: null,
      ignored_undef: undefined,
      ignored_nan: Number.NaN,
      ignored_inf: Number.POSITIVE_INFINITY,
      long_str: 'x'.repeat(150),
    });

    assert.deepEqual(cleaned, {
      game_id: 'yads',
      mode: 'daily',
      tier: 'hard',
      moves: 36,
      is_optimal: 'true',
      is_deal_of_the_day: 'false',
      long_str: 'x'.repeat(100),
    });
  });

  it('is a safe no-op in Node/SSR environments without window', () => {
    assert.doesNotThrow(() => {
      trackGameEvent('game_completed', {
        game_id: 'yapp',
        mode: 'daily',
        tier: 'easy',
        score: 10500,
      });
    });
  });
});
