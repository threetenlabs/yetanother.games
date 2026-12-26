import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import { STAGE_LOCK_MIN_FREE_PX, stageFitsViewport } from '../src/games/platform/stageScrollLock.ts';

describe('game card scroll lock', () => {
  it('locks only when the card fits with room left to scroll the page', () => {
    // iPhone 13 portrait: YAPP's card is ~555px in a 664px viewport.
    assert.equal(stageFitsViewport(555, 664), true);
    // Exactly the minimum free strip still counts as fitting; one pixel less does not.
    assert.equal(stageFitsViewport(664 - STAGE_LOCK_MIN_FREE_PX, 664), true);
    assert.equal(stageFitsViewport(664 - STAGE_LOCK_MIN_FREE_PX + 1, 664), false);
    // Phone in landscape: the card is taller than the screen, so the page must stay scrollable.
    assert.equal(stageFitsViewport(555, 340), false);
  });

  it('never locks on missing or zero measurements', () => {
    assert.equal(stageFitsViewport(0, 664), false);
    assert.equal(stageFitsViewport(555, 0), false);
    assert.equal(stageFitsViewport(Number.NaN, 664), false);
  });

  for (const game of ['yapp', 'yarp'] as const) {
    it(`${game} wires the lock to its card`, () => {
      const ui = readFileSync(new URL(`../src/games/${game}/ui.ts`, import.meta.url), 'utf8');
      assert.match(ui, new RegExp(`watchStageScrollLock\\(root, root\\.closest<HTMLElement>\\('\\.${game}-page'\\) \\?\\? root, '\\.${game}-stage'\\)`));
      assert.match(ui, new RegExp(`class="${game}-stage"`));
      const css = readFileSync(new URL(`../src/games/${game}/${game}.css`, import.meta.url), 'utf8');
      assert.match(css, new RegExp(`\\.${game}-page\\[data-stage-locked\\] \\.${game}-stage \\{\\s*touch-action: none;`));
      const view = readFileSync(
        new URL(`../src/components/pages/${game === 'yapp' ? 'Yapp' : 'Yarp'}PageView.astro`, import.meta.url),
        'utf8',
      );
      assert.match(view, new RegExp(`class="${game}-page`));
    });
  }
});

describe('game card metrics keep a fixed width', () => {
  // 9/25 -> 10/25 used to wrap the Hint/Step/Clear row onto a second line mid-game,
  // which made the board jump down and back up (seen on Mike's iPhone, 2026-12-26).
  it('yapp reserves room for its widest numbers and the pause button', () => {
    const css = readFileSync(new URL('../src/games/yapp/yapp.css', import.meta.url), 'utf8');
    assert.match(css, /#yappCellsVal \{ min-width: 5ch; \}/);
    assert.match(css, /#yappTrimsVal \{ min-width: 2ch; \}/);
    assert.match(css, /#yappClock \{ min-width: 5ch; \}/);
    const ui = readFileSync(new URL('../src/games/yapp/ui.ts', import.meta.url), 'utf8');
    assert.match(ui, /ttl-pause-slot/);
  });

  it('yarp reserves room for its widest numbers and the pause button', () => {
    const css = readFileSync(new URL('../src/games/yarp/yarp.css', import.meta.url), 'utf8');
    assert.match(css, /\.yarp-metric-val\.is-count \{ min-width: 2ch; \}/);
    assert.match(css, /\.yarp-metric-val\.is-clock \{ min-width: 5ch; \}/);
    const ui = readFileSync(new URL('../src/games/yarp/ui.ts', import.meta.url), 'utf8');
    assert.match(ui, /yarp-metric-val is-count">\$\{shownMoves\}/);
    assert.match(ui, /ttl-pause-slot/);
  });
});
